# routers/webhooks.py
import json
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

import models
import schemas
from auth import hash_password, require_role
from database import get_db

router = APIRouter(prefix="/webhooks")


@router.post("", response_model=schemas.WebhookConfigOut, status_code=status.HTTP_201_CREATED)
def create_webhook(
    payload: schemas.WebhookConfigCreate,
    db: Session = Depends(get_db),
    _user=Depends(require_role("admin")),
):
    wh = models.WebhookConfig(
        url=payload.url,
        secret_hash=hash_password(payload.secret),
        events=json.dumps(payload.events),
    )
    db.add(wh)
    db.commit()
    db.refresh(wh)
    return wh


@router.get("", response_model=List[schemas.WebhookConfigOut])
def list_webhooks(db: Session = Depends(get_db), _user=Depends(require_role("admin"))):
    return db.query(models.WebhookConfig).filter(models.WebhookConfig.is_active == True).all()


@router.delete("/{webhook_id}", status_code=status.HTTP_204_NO_CONTENT)
def disable_webhook(
    webhook_id: int,
    db: Session = Depends(get_db),
    _user=Depends(require_role("admin")),
):
    wh = db.get(models.WebhookConfig, webhook_id)
    if not wh:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Webhook not found")
    wh.is_active = False
    db.commit()
