"""
ecosystem.py — Digital UN Node Registry
Satellite services register here and push telemetry to the DAO governance hub.
"""
from __future__ import annotations

from datetime import datetime, timezone
from typing import List, Optional

import httpx
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, HttpUrl
from sqlalchemy.orm import Session

from database import get_db
from models import (
    EcosystemNode, EcosystemNodeMetric,
    NodeCategory, NodeStatus,
)

router = APIRouter()


# ── Schemas ───────────────────────────────────────────────────────────────────

class NodeRegisterRequest(BaseModel):
    name: str
    project_id: Optional[str] = None
    category: NodeCategory
    description: Optional[str] = None
    endpoint_url: Optional[str] = None
    health_path: str = "/health"


class NodeMetricPush(BaseModel):
    key: str
    value: float
    unit: Optional[str] = None


class NodeOut(BaseModel):
    id: int
    name: str
    project_id: Optional[str]
    category: NodeCategory
    status: NodeStatus
    description: Optional[str]
    endpoint_url: Optional[str]
    last_seen: Optional[datetime]
    registered_at: datetime
    is_active: bool

    class Config:
        from_attributes = True


class NodeMetricOut(BaseModel):
    id: int
    node_id: int
    key: str
    value: float
    unit: Optional[str]
    recorded_at: datetime

    class Config:
        from_attributes = True


# ── Helpers ───────────────────────────────────────────────────────────────────

def _now() -> datetime:
    return datetime.now(timezone.utc)


async def _probe_health(node: EcosystemNode) -> NodeStatus:
    """Non-blocking health check against the satellite's health endpoint."""
    if not node.endpoint_url:
        return NodeStatus.pending
    url = node.endpoint_url.rstrip("/") + node.health_path
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            r = await client.get(url)
        return NodeStatus.online if r.status_code == 200 else NodeStatus.degraded
    except Exception:
        return NodeStatus.offline


# ── Endpoints ─────────────────────────────────────────────────────────────────

@router.get("/ecosystem/nodes", response_model=List[NodeOut], summary="List all ecosystem nodes")
def list_nodes(
    category: Optional[NodeCategory] = None,
    status: Optional[NodeStatus] = None,
    db: Session = Depends(get_db),
):
    q = db.query(EcosystemNode).filter(EcosystemNode.is_active == True)
    if category:
        q = q.filter(EcosystemNode.category == category)
    if status:
        q = q.filter(EcosystemNode.status == status)
    return q.order_by(EcosystemNode.category, EcosystemNode.name).all()


@router.post("/ecosystem/nodes", response_model=NodeOut, status_code=status.HTTP_201_CREATED,
             summary="Register a satellite node")
def register_node(body: NodeRegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(EcosystemNode).filter_by(name=body.name, is_active=True).first()
    if existing:
        raise HTTPException(status_code=409, detail="Node with this name already registered")
    node = EcosystemNode(**body.model_dump())
    db.add(node)
    db.commit()
    db.refresh(node)
    return node


@router.get("/ecosystem/nodes/{node_id}", response_model=NodeOut)
def get_node(node_id: int, db: Session = Depends(get_db)):
    node = db.query(EcosystemNode).get(node_id)
    if not node or not node.is_active:
        raise HTTPException(status_code=404, detail="Node not found")
    return node


@router.patch("/ecosystem/nodes/{node_id}/status", response_model=NodeOut,
              summary="Update node status (online/offline/degraded)")
def update_node_status(node_id: int, new_status: NodeStatus, db: Session = Depends(get_db)):
    node = db.query(EcosystemNode).get(node_id)
    if not node or not node.is_active:
        raise HTTPException(status_code=404, detail="Node not found")
    node.status = new_status
    if new_status == NodeStatus.online:
        node.last_seen = _now()
    db.commit()
    db.refresh(node)
    return node


@router.delete("/ecosystem/nodes/{node_id}", status_code=status.HTTP_204_NO_CONTENT,
               summary="Deregister a node")
def deregister_node(node_id: int, db: Session = Depends(get_db)):
    node = db.query(EcosystemNode).get(node_id)
    if not node:
        raise HTTPException(status_code=404, detail="Node not found")
    node.is_active = False
    db.commit()


# ── Telemetry ─────────────────────────────────────────────────────────────────

@router.post("/ecosystem/nodes/{node_id}/metrics", response_model=NodeMetricOut,
             status_code=status.HTTP_201_CREATED, summary="Push telemetry from a satellite node")
def push_metric(node_id: int, body: NodeMetricPush, db: Session = Depends(get_db)):
    node = db.query(EcosystemNode).get(node_id)
    if not node or not node.is_active:
        raise HTTPException(status_code=404, detail="Node not found")
    metric = EcosystemNodeMetric(
        node_id=node_id,
        key=body.key,
        value=body.value,
        unit=body.unit,
    )
    node.last_seen = _now()
    node.status = NodeStatus.online
    db.add(metric)
    db.commit()
    db.refresh(metric)
    return metric


@router.get("/ecosystem/nodes/{node_id}/metrics", response_model=List[NodeMetricOut],
            summary="Get latest telemetry for a node")
def get_node_metrics(node_id: int, limit: int = 50, db: Session = Depends(get_db)):
    node = db.query(EcosystemNode).get(node_id)
    if not node or not node.is_active:
        raise HTTPException(status_code=404, detail="Node not found")
    return (
        db.query(EcosystemNodeMetric)
        .filter_by(node_id=node_id)
        .order_by(EcosystemNodeMetric.recorded_at.desc())
        .limit(limit)
        .all()
    )


# ── Summary ───────────────────────────────────────────────────────────────────

@router.get("/ecosystem/summary", summary="High-level ecosystem health summary")
def ecosystem_summary(db: Session = Depends(get_db)):
    nodes = db.query(EcosystemNode).filter_by(is_active=True).all()
    by_category: dict = {}
    for node in nodes:
        cat = node.category.value
        by_category.setdefault(cat, {"total": 0, "online": 0, "offline": 0, "pending": 0})
        by_category[cat]["total"] += 1
        by_category[cat][node.status.value] = by_category[cat].get(node.status.value, 0) + 1

    return {
        "total_nodes": len(nodes),
        "online": sum(1 for n in nodes if n.status == NodeStatus.online),
        "offline": sum(1 for n in nodes if n.status == NodeStatus.offline),
        "pending": sum(1 for n in nodes if n.status == NodeStatus.pending),
        "by_category": by_category,
        "generated_by": "SAMPO AI OS",
    }
