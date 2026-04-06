# routers/tokens.py
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

import models
import schemas
from auth import get_current_user, require_role
from database import get_db

router = APIRouter(prefix="/tokens")


@router.post("", response_model=schemas.TokenOut, status_code=status.HTTP_201_CREATED)
def create_token(
    payload: schemas.TokenCreate,
    db: Session = Depends(get_db),
    _user=Depends(require_role("admin")),
):
    if db.query(models.Token).filter(models.Token.symbol == payload.symbol).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Symbol already exists")
    token = models.Token(**payload.model_dump())
    db.add(token)
    db.commit()
    db.refresh(token)
    return token


@router.get("", response_model=List[schemas.TokenOut])
def list_tokens(db: Session = Depends(get_db), _user=Depends(get_current_user)):
    return db.query(models.Token).all()


@router.get("/{token_id}", response_model=schemas.TokenOut)
def get_token(token_id: int, db: Session = Depends(get_db), _user=Depends(get_current_user)):
    token = db.get(models.Token, token_id)
    if not token:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Token not found")
    return token


@router.post("/{token_id}/conditions", response_model=schemas.VestingConditionOut, status_code=status.HTTP_201_CREATED)
def add_vesting_condition(
    token_id: int,
    payload: schemas.VestingConditionCreate,
    db: Session = Depends(get_db),
    _user=Depends(require_role("admin", "governor")),
):
    if not db.get(models.Token, token_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Token not found")
    condition = models.VestingCondition(**payload.model_dump(exclude={"token_id"}), token_id=token_id)
    db.add(condition)
    db.commit()
    db.refresh(condition)
    return condition


@router.get("/{token_id}/conditions", response_model=List[schemas.VestingConditionOut])
def list_vesting_conditions(
    token_id: int,
    db: Session = Depends(get_db),
    _user=Depends(get_current_user),
):
    if not db.get(models.Token, token_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Token not found")
    return db.query(models.VestingCondition).filter(
        models.VestingCondition.token_id == token_id,
        models.VestingCondition.is_active == True,
    ).all()


@router.get("/{token_id}/balances", response_model=List[schemas.TokenVestingBalanceOut])
def list_vesting_balances(
    token_id: int,
    db: Session = Depends(get_db),
    _user=Depends(get_current_user),
):
    if not db.get(models.Token, token_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Token not found")
    return db.query(models.TokenVestingBalance).filter(
        models.TokenVestingBalance.token_id == token_id
    ).all()
