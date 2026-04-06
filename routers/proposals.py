# routers/proposals.py
from datetime import datetime, timezone
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

import models
import schemas
from auth import get_current_user, require_role
from database import get_db

router = APIRouter(prefix="/proposals")


def _tally(proposal: models.Proposal) -> dict:
    counts = {"for": 0, "against": 0, "abstain": 0}
    for v in proposal.votes:
        counts[v.choice] += 1
    return counts


def _resolve_status(proposal: models.Proposal) -> models.ProposalStatus:
    """Determine final status when deadline has passed."""
    now = datetime.utcnow()
    deadline = proposal.voting_deadline
    # Strip tz info if present (SQLite stores naive datetimes)
    if hasattr(deadline, 'tzinfo') and deadline.tzinfo is not None:
        deadline = deadline.replace(tzinfo=None)
    if now < deadline:
        return proposal.status  # still open

    tally = _tally(proposal)
    total = sum(tally.values())
    if total < proposal.quorum_threshold:
        return models.ProposalStatus.expired

    if tally["for"] > tally["against"]:
        return models.ProposalStatus.passed
    return models.ProposalStatus.rejected


@router.post("", response_model=schemas.ProposalOut, status_code=status.HTTP_201_CREATED)
def create_proposal(
    payload: schemas.ProposalCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_role("admin", "governor")),
):
    proposal = models.Proposal(**payload.model_dump(), proposer_id=current_user.id)
    db.add(proposal)
    db.commit()
    db.refresh(proposal)
    return _enrich(proposal)


@router.get("", response_model=List[schemas.ProposalOut])
def list_proposals(db: Session = Depends(get_db), _user=Depends(get_current_user)):
    proposals = db.query(models.Proposal).order_by(models.Proposal.created_at.desc()).all()
    for p in proposals:
        new_status = _resolve_status(p)
        if new_status != p.status:
            p.status = new_status
            db.commit()
    return [_enrich(p) for p in proposals]


@router.get("/{proposal_id}", response_model=schemas.ProposalOut)
def get_proposal(
    proposal_id: int,
    db: Session = Depends(get_db),
    _user=Depends(get_current_user),
):
    proposal = db.get(models.Proposal, proposal_id)
    if not proposal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found")
    new_status = _resolve_status(proposal)
    if new_status != proposal.status:
        proposal.status = new_status
        db.commit()
    return _enrich(proposal)


@router.post("/{proposal_id}/vote", response_model=schemas.VoteOut, status_code=status.HTTP_201_CREATED)
def cast_vote(
    proposal_id: int,
    payload: schemas.VoteCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_role("admin", "governor")),
):
    proposal = db.get(models.Proposal, proposal_id)
    if not proposal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found")

    if proposal.status != models.ProposalStatus.open:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Proposal is not open for voting")

    if datetime.utcnow() > proposal.voting_deadline:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Voting deadline has passed")

    existing = db.query(models.Vote).filter(
        models.Vote.proposal_id == proposal_id,
        models.Vote.voter_id == current_user.id,
    ).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Already voted on this proposal")

    vote = models.Vote(proposal_id=proposal_id, voter_id=current_user.id, choice=payload.choice)
    db.add(vote)
    db.commit()
    db.refresh(vote)
    return vote


def _enrich(p: models.Proposal) -> schemas.ProposalOut:
    tally = _tally(p)
    out = schemas.ProposalOut.model_validate(p)
    out.votes_for = tally["for"]
    out.votes_against = tally["against"]
    out.votes_abstain = tally["abstain"]
    return out
