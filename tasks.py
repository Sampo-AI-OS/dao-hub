# tasks.py
from __future__ import annotations

import hashlib
import hmac
import json
import logging
from datetime import datetime, timezone
from decimal import Decimal
from typing import List

import httpx
import structlog
from apscheduler.schedulers.background import BackgroundScheduler
from sqlalchemy.orm import Session

from config import settings
from database import SessionLocal
import models

log = structlog.get_logger(__name__)

_scheduler = BackgroundScheduler(timezone="UTC")


# ── Operator evaluation ───────────────────────────────────────────────────────
_OPS = {
    models.ConditionOperator.gt:  lambda v, t: v > t,
    models.ConditionOperator.lt:  lambda v, t: v < t,
    models.ConditionOperator.gte: lambda v, t: v >= t,
    models.ConditionOperator.lte: lambda v, t: v <= t,
    models.ConditionOperator.eq:  lambda v, t: v == t,
    models.ConditionOperator.neq: lambda v, t: v != t,
}


def _do_evaluate(db: Session) -> List[int]:
    """
    Core evaluation logic — shared by the scheduler and the /evaluate endpoint.
    Returns list of VestingExecution IDs that were triggered.
    """
    # Latest metric per dimension
    from sqlalchemy import func
    subq = (
        db.query(
            models.EcosystemMetric.dimension,
            func.max(models.EcosystemMetric.timestamp).label("latest"),
        )
        .filter(models.EcosystemMetric.is_active == True)
        .group_by(models.EcosystemMetric.dimension)
        .subquery()
    )
    latest_metrics = (
        db.query(models.EcosystemMetric)
        .join(
            subq,
            (models.EcosystemMetric.dimension == subq.c.dimension)
            & (models.EcosystemMetric.timestamp == subq.c.latest),
        )
        .all()
    )
    metric_map = {m.dimension: Decimal(str(m.value)) for m in latest_metrics}

    # Active conditions not yet executed
    already_executed_condition_ids = (
        db.query(models.VestingExecution.condition_id)
        .filter(models.VestingExecution.status == models.ExecutionStatus.executed)
        .subquery()
    )
    conditions = (
        db.query(models.VestingCondition)
        .filter(
            models.VestingCondition.is_active == True,
            ~models.VestingCondition.id.in_(already_executed_condition_ids),
        )
        .all()
    )

    triggered_ids: List[int] = []

    for cond in conditions:
        metric_val = metric_map.get(cond.condition_dim)
        if metric_val is None:
            continue
        threshold = Decimal(str(cond.condition_value))
        evaluator = _OPS.get(cond.condition_operator)
        if not evaluator:
            continue
        if not evaluator(metric_val, threshold):
            continue

        # Condition met — create execution record
        amount = Decimal(str(cond.one_time_release or 0))
        execution = models.VestingExecution(
            token_id=cond.token_id,
            condition_id=cond.id,
            amount=amount,
            status=models.ExecutionStatus.executed,
        )
        db.add(execution)

        # Write immutable audit event
        event = models.GovernanceEvent(
            entity_type="VestingExecution",
            entity_id=None,  # will be updated after flush
            action="vesting_triggered",
            payload=json.dumps({
                "condition_id": cond.id,
                "dimension": cond.condition_dim,
                "operator": cond.condition_operator,
                "threshold": str(threshold),
                "metric_value": str(metric_val),
                "amount": str(amount),
            }),
        )
        db.add(event)
        db.flush()  # get execution.id
        event.entity_id = execution.id
        db.commit()

        triggered_ids.append(execution.id)
        log.info("vesting_triggered", condition_id=cond.id, execution_id=execution.id, amount=str(amount))

        # Dispatch webhooks
        _dispatch_webhooks(db, "vesting_triggered", {
            "execution_id": execution.id,
            "condition_id": cond.id,
            "token_id": cond.token_id,
            "amount": str(amount),
        })

    return triggered_ids


def _dispatch_webhooks(db: Session, event_name: str, payload: dict) -> None:
    """Send HMAC-SHA256-signed POST to all active webhooks subscribed to event_name."""
    webhooks = (
        db.query(models.WebhookConfig)
        .filter(models.WebhookConfig.is_active == True)
        .all()
    )
    body = json.dumps({"event": event_name, "data": payload}).encode()

    for wh in webhooks:
        try:
            subscribed = json.loads(wh.events)
        except Exception:
            continue
        if event_name not in subscribed and "*" not in subscribed:
            continue

        # HMAC-SHA256 signature using the raw secret from config (if set)
        secret = settings.WEBHOOK_SECRET.encode() if settings.WEBHOOK_SECRET else b""
        sig = hmac.new(secret, body, hashlib.sha256).hexdigest() if secret else ""
        headers = {"Content-Type": "application/json"}
        if sig:
            headers["X-DAO-Signature"] = f"sha256={sig}"

        try:
            with httpx.Client(timeout=5.0) as client:
                resp = client.post(wh.url, content=body, headers=headers)
            log.info("webhook_dispatched", url=wh.url, status=resp.status_code)
        except Exception as exc:
            log.warning("webhook_dispatch_failed", url=wh.url, error=str(exc))


# ── Scheduler lifecycle ───────────────────────────────────────────────────────

def _scheduled_evaluate():
    db = SessionLocal()
    try:
        triggered = _do_evaluate(db)
        if triggered:
            log.info("scheduler_evaluate_done", triggered_count=len(triggered))
    except Exception as exc:
        log.error("scheduler_evaluate_error", error=str(exc))
        db.rollback()
    finally:
        db.close()


def start_scheduler() -> None:
    _scheduler.add_job(
        _scheduled_evaluate,
        trigger="interval",
        seconds=settings.SCHEDULER_INTERVAL_SECONDS,
        id="evaluate_vesting",
        replace_existing=True,
    )
    _scheduler.start()


def stop_scheduler() -> None:
    if _scheduler.running:
        _scheduler.shutdown(wait=False)
