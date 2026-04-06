# routers/audit.py
from datetime import datetime
from typing import List, Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

import models
import schemas
from auth import require_role
from database import get_db

router = APIRouter(prefix="/audit")


@router.get("", response_model=List[schemas.GovernanceEventOut])
def list_events(
    entity_type: Optional[str] = Query(default=None),
    actor_id: Optional[int] = Query(default=None),
    from_ts: Optional[datetime] = Query(default=None),
    to_ts: Optional[datetime] = Query(default=None),
    limit: int = Query(default=100, le=500),
    db: Session = Depends(get_db),
    _user=Depends(require_role("admin")),
):
    q = db.query(models.GovernanceEvent).order_by(models.GovernanceEvent.timestamp.desc())
    if entity_type:
        q = q.filter(models.GovernanceEvent.entity_type == entity_type)
    if actor_id is not None:
        q = q.filter(models.GovernanceEvent.actor_id == actor_id)
    if from_ts:
        q = q.filter(models.GovernanceEvent.timestamp >= from_ts)
    if to_ts:
        q = q.filter(models.GovernanceEvent.timestamp <= to_ts)
    return q.limit(limit).all()
