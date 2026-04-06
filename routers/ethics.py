# routers/ethics.py
"""
Proxy to the Multi-Agent AI Consensus / Ethics Engine (Node #2).
Fetches proposal evaluations and audit summary, making them visible
in the DAO Hub governance dashboard.
"""
from typing import Any, Dict, List, Optional

import httpx
from fastapi import APIRouter, Depends, HTTPException, status

from auth import get_current_user
from config import settings

router = APIRouter(prefix="/ethics")

_TOKEN_CACHE: Dict[str, str] = {}


def _get_ethics_token() -> str:
    """Obtain (and cache) a bearer token from the Ethics Engine."""
    cached = _TOKEN_CACHE.get("token")
    if cached:
        return cached

    try:
        resp = httpx.post(
            f"{settings.ETHICS_ENGINE_URL}/api/v1/auth/token",
            data={"username": "admin", "password": settings.ETHICS_ENGINE_ADMIN_PASSWORD},
            timeout=10,
        )
        resp.raise_for_status()
        token = resp.json()["access_token"]
        _TOKEN_CACHE["token"] = token
        return token
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Ethics Engine unreachable: {exc}",
        )


def _ethics_get(path: str) -> Any:
    """GET from Ethics Engine, refreshing token on 401."""
    token = _get_ethics_token()
    try:
        resp = httpx.get(
            f"{settings.ETHICS_ENGINE_URL}{path}",
            headers={"Authorization": f"Bearer {token}"},
            timeout=10,
        )
        if resp.status_code == 401:
            _TOKEN_CACHE.clear()
            token = _get_ethics_token()
            resp = httpx.get(
                f"{settings.ETHICS_ENGINE_URL}{path}",
                headers={"Authorization": f"Bearer {token}"},
                timeout=10,
            )
        resp.raise_for_status()
        return resp.json()
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Ethics Engine error: {exc}",
        )


def _ethics_post(path: str, body: Any) -> Any:
    """POST to Ethics Engine, refreshing token on 401."""
    token = _get_ethics_token()
    try:
        resp = httpx.post(
            f"{settings.ETHICS_ENGINE_URL}{path}",
            json=body,
            headers={"Authorization": f"Bearer {token}"},
            timeout=30,
        )
        if resp.status_code == 401:
            _TOKEN_CACHE.clear()
            token = _get_ethics_token()
            resp = httpx.post(
                f"{settings.ETHICS_ENGINE_URL}{path}",
                json=body,
                headers={"Authorization": f"Bearer {token}"},
                timeout=30,
            )
        resp.raise_for_status()
        return resp.json()
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Ethics Engine error: {exc}",
        )


@router.get("/evaluations", response_model=List[Dict])
def list_ethics_evaluations(
    limit: int = 50,
    _user=Depends(get_current_user),
):
    """
    Proxy: return recent proposal evaluations from the Ethics Engine (Node #2).
    Each record includes: proposal_name, recommendation, overall_ethics_score,
    gini_coefficient, public_benefit_score, evidence_quality_score, bias_flags.
    """
    data = _ethics_get(f"/api/v1/ethics/evaluations?limit={limit}")
    return data


@router.get("/audit", response_model=Dict)
def ethics_audit_summary(
    _user=Depends(get_current_user),
):
    """
    Proxy: return the aggregate ethics audit summary from the Ethics Engine (Node #2).
    Shows totals: approved / needs_review / rejected, average scores, top bias types.
    """
    return _ethics_get("/api/v1/ethics/audit")


@router.get("/consensus/history", response_model=List[Dict])
def consensus_history(
    _user=Depends(get_current_user),
):
    """
    Proxy: return all consensus rounds from the Ethics Engine (Node #2).
    Used for audit-trail transparency inside proposal evaluations.
    """
    data = _ethics_get("/api/v1/consensus/history")
    # The engine wraps the list in {"value": [...], "Count": N}
    if isinstance(data, dict) and "value" in data:
        return data["value"]
    if isinstance(data, list):
        return data
    return []


@router.get("/values", response_model=Dict)
def ethics_values_manifest():
    """
    Proxy: return the immutable Agent Values Manifest from the Ethics Engine.
    Public endpoint — no auth required.
    """
    try:
        resp = httpx.get(f"{settings.ETHICS_ENGINE_URL}/api/v1/ethics/values", timeout=10)
        resp.raise_for_status()
        return resp.json()
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Ethics Engine unreachable: {exc}",
        )


# ─── Agents ───────────────────────────────────────────────────────────────────

@router.get("/agents", response_model=List[Dict])
def list_agents(_user=Depends(get_current_user)):
    """
    Proxy: list all AI agents in the Ethics Engine (name, type, state, belief, reward).
    """
    return _ethics_get("/api/v1/agents")


@router.get("/agents/{agent_id}", response_model=Dict)
def get_agent(agent_id: str, _user=Depends(get_current_user)):
    """
    Proxy: return a single agent by ID.
    """
    return _ethics_get(f"/api/v1/agents/{agent_id}")


# ─── Network Topology ─────────────────────────────────────────────────────────

@router.get("/network/topology", response_model=Dict)
def network_topology(_user=Depends(get_current_user)):
    """
    Proxy: return the current network topology snapshot from the Ethics Engine.
    Includes total/active/byzantine agent counts, leader ID, connectivity ratio,
    fault tolerance ratio, and total consensus rounds run.
    """
    return _ethics_get("/api/v1/network/topology")


# ─── Consensus ────────────────────────────────────────────────────────────────

@router.post("/consensus/run", response_model=Dict, status_code=201)
def run_consensus(body: Dict, _user=Depends(get_current_user)):
    """
    Proxy: trigger a new consensus round on the Ethics Engine.
    Required body fields:
      - algorithm: "belief_propagation" | "raft" | "byzantine_ft"
    Optional:
      - max_iterations (default 100)
      - convergence_threshold (default 0.001)
      - byzantine_fraction (default 0.1, only used for byzantine_ft)
    """
    return _ethics_post("/api/v1/consensus/run", body)


# ─── Simulations ──────────────────────────────────────────────────────────────

@router.get("/simulation/runs", response_model=List[Dict])
def list_simulations(_user=Depends(get_current_user)):
    """
    Proxy: list all past simulation runs from the Ethics Engine.
    """
    return _ethics_get("/api/v1/simulation/runs")


@router.post("/simulation/run", response_model=Dict, status_code=201)
def run_simulation(body: Dict, _user=Depends(get_current_user)):
    """
    Proxy: run a new multi-agent consensus simulation on the Ethics Engine.
    Required body fields:
      - name: str
      - num_agents: int (max 100)
      - algorithm: "belief_propagation" | "raft" | "byzantine_ft"
    Optional:
      - byzantine_fraction (default 0.1)
      - max_iterations (default 50)
    Returns full simulation results including convergence, iterations, and error.
    """
    return _ethics_post("/api/v1/simulation/run", body)


# ─── Learning / Rewards ───────────────────────────────────────────────────────

@router.get("/learning/rewards", response_model=List[Dict])
def learning_rewards(_user=Depends(get_current_user)):
    """
    Proxy: return agent reward leaderboard from the Ethics Engine.
    Lists all agents sorted by total accumulated reward (highest first).
    Includes: agent_id, name, reward_total, message_count, current_belief.
    """
    return _ethics_get("/api/v1/learning/rewards")


# ─── Proposal Evaluation (POST) ───────────────────────────────────────────────

@router.post("/evaluate", response_model=Dict, status_code=201)
def submit_proposal_evaluation(body: Dict, _user=Depends(get_current_user)):
    """
    Proxy: submit a proposal to the Ethics Engine for full evaluation.
    Required body fields:
      - proposal_name: str
      - beneficiary_distribution: list[float]  (must sum to ~1.0, all ≥ 0)
      - evidence_claims: list[{claim, source, sample_size?, confidence_interval?}]
    Optional:
      - description: str
    Returns: recommendation (approve | review | reject), scores, bias_flags, reasoning.
    The engine applies Rawlsian fairness: Gini < 0.40 required, public benefit ≥ 50%,
    evidence quality ≥ 0.60.
    """
    return _ethics_post("/api/v1/ethics/evaluate", body)


# ─── Gini Calculator ──────────────────────────────────────────────────────────

@router.post("/gini/calculate", response_model=Dict)
def calculate_gini(distribution: List[float], _user=Depends(get_current_user)):
    """
    Proxy: pre-check a benefit distribution's Gini coefficient before full proposal submission.
    Pass distribution as a JSON array of non-negative floats in the request body.
    Returns gini_coefficient, threshold (0.40), passes (bool), and interpretation.
    """
    return _ethics_post("/api/v1/ethics/gini/calculate", distribution)
