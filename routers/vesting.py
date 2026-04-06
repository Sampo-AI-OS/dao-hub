# routers/vesting.py
from decimal import Decimal
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

import models
import schemas
from auth import get_current_user, require_role
from database import get_db

router = APIRouter()

# ── Operator evaluation ───────────────────────────────────────────────────────
_OPS = {
    models.ConditionOperator.gt:  lambda v, t: v > t,
    models.ConditionOperator.lt:  lambda v, t: v < t,
    models.ConditionOperator.gte: lambda v, t: v >= t,
    models.ConditionOperator.lte: lambda v, t: v <= t,
    models.ConditionOperator.eq:  lambda v, t: v == t,
    models.ConditionOperator.neq: lambda v, t: v != t,
}


@router.post("/evaluate", status_code=status.HTTP_200_OK)
def evaluate_conditions(
    db: Session = Depends(get_db),
    current_user=Depends(require_role("admin", "governor")),
):
    """Evaluate all active vesting conditions against the latest metric per dimension."""
    from tasks import _do_evaluate  # avoid circular at module load
    triggered = _do_evaluate(db)
    return {"status": "evaluated", "triggered": triggered}


@router.get("/tokens/{token_id}/vesting", response_model=List[schemas.VestingExecutionOut])
def get_vesting_executions(
    token_id: int,
    db: Session = Depends(get_db),
    _user=Depends(get_current_user),
):
    token = db.get(models.Token, token_id)
    if not token:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Token not found")
    return db.query(models.VestingExecution).filter(
        models.VestingExecution.token_id == token_id
    ).order_by(models.VestingExecution.executed_at.desc()).all()
