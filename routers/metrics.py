# routers/metrics.py
import json
from typing import List, Optional

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

import models
import schemas
from auth import get_current_user, require_role
from database import get_db, redis_client
from config import settings

router = APIRouter(prefix="/metrics")

_CACHE_KEY = "metrics:list"


@router.post("", response_model=schemas.EcosystemMetricOut, status_code=status.HTTP_201_CREATED)
def create_metric(
    payload: schemas.EcosystemMetricCreate,
    db: Session = Depends(get_db),
    _user=Depends(require_role("admin", "governor")),
):
    metric = models.EcosystemMetric(**payload.model_dump())
    db.add(metric)
    db.commit()
    db.refresh(metric)
    # Invalidate cache and publish real-time event
    redis_client.delete(_CACHE_KEY)
    redis_client.publish("metrics:updates", json.dumps({"id": metric.id, "dimension": metric.dimension, "value": str(metric.value)}))
    return metric


@router.get("", response_model=List[schemas.EcosystemMetricOut])
def list_metrics(
    limit: int = 100,
    dimension: Optional[str] = None,
    db: Session = Depends(get_db),
    _user=Depends(get_current_user),
):
    # Try Redis cache for unfiltered list
    if dimension is None and limit == 100:
        cached = redis_client.get(_CACHE_KEY)
        if cached:
            return json.loads(cached)

    query = db.query(models.EcosystemMetric).order_by(models.EcosystemMetric.timestamp.desc())
    if dimension:
        query = query.filter(models.EcosystemMetric.dimension == dimension)
    results = query.limit(limit).all()

    if dimension is None and limit == 100:
        redis_client.setex(_CACHE_KEY, settings.REDIS_CACHE_TTL_SECONDS, json.dumps([schemas.EcosystemMetricOut.model_validate(r).model_dump(mode="json") for r in results]))

    return results
