# routers/markets.py
"""
Proxy router aggregating three market/commodity nodes into the DAO Hub:
  - Renewable Energy Trading   (opp_eb9c10fda1, port 8001)
  - Emerging Market Analytics  (opp_185f7e93c0, port 8002)
  - EITN Mining ESG Monitor    (opp_6e413bb7f7, port 8007)
"""
from typing import Any, Dict

import httpx
from fastapi import APIRouter, Depends, HTTPException, status

from auth import get_current_user
from config import settings

router = APIRouter(prefix="/markets")

# ── Per-node token caches ─────────────────────────────────────────────────────
_ESG_TOKEN_CACHE: Dict[str, str] = {}


def _simple_get(base_url: str, path: str) -> Any:
    """GET without auth — for public endpoints on energy/instruments nodes."""
    try:
        resp = httpx.get(f"{base_url}{path}", timeout=10)
        resp.raise_for_status()
        return resp.json()
    except httpx.HTTPStatusError as exc:
        raise HTTPException(status_code=exc.response.status_code, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=str(exc))


def _get_esg_token() -> str:
    cached = _ESG_TOKEN_CACHE.get("token")
    if cached:
        return cached
    try:
        resp = httpx.post(
            f"{settings.ESG_MONITOR_URL}/api/v1/auth/token",
            data={"username": "admin", "password": settings.ESG_MONITOR_ADMIN_PASSWORD},
            timeout=10,
        )
        resp.raise_for_status()
        token = resp.json()["access_token"]
        _ESG_TOKEN_CACHE["token"] = token
        return token
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"ESG Monitor node unreachable: {exc}",
        )


def _esg_get(path: str) -> Any:
    token = _get_esg_token()
    try:
        resp = httpx.get(
            f"{settings.ESG_MONITOR_URL}{path}",
            headers={"Authorization": f"Bearer {token}"},
            timeout=10,
        )
        if resp.status_code == 401:
            _ESG_TOKEN_CACHE.clear()
            token = _get_esg_token()
            resp = httpx.get(
                f"{settings.ESG_MONITOR_URL}{path}",
                headers={"Authorization": f"Bearer {token}"},
                timeout=10,
            )
        resp.raise_for_status()
        return resp.json()
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=str(exc))


# ── Renewable Energy endpoints ────────────────────────────────────────────────

@router.get("/energy/latest")
def energy_latest(_: Any = Depends(get_current_user)):
    return _simple_get(settings.ENERGY_TRADING_URL, "/api/v1/market/latest")


@router.get("/energy/history")
def energy_history(_: Any = Depends(get_current_user)):
    data = _simple_get(settings.ENERGY_TRADING_URL, "/api/v1/market/history")
    # Unwrap {"value": [...], "Count": N} envelope if present
    if isinstance(data, dict) and "value" in data:
        return data["value"]
    return data


@router.post("/energy/optimize")
def energy_optimize(payload: Dict = None, _: Any = Depends(get_current_user)):
    """Get optimal energy routing strategy from the trading node."""
    try:
        resp = httpx.post(
            f"{settings.ENERGY_TRADING_URL}/api/v1/optimize",
            json=payload or {},
            timeout=10,
        )
        resp.raise_for_status()
        return resp.json()
    except httpx.HTTPStatusError as exc:
        raise HTTPException(status_code=exc.response.status_code, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=str(exc))


# ── Emerging Market Analytics endpoints ──────────────────────────────────────

@router.get("/instruments")
def market_instruments(_: Any = Depends(get_current_user)):
    data = _simple_get(settings.EMERGING_MARKETS_URL, "/api/v1/instruments")
    if isinstance(data, dict) and "value" in data:
        return data["value"]
    return data


# ── ESG Monitor endpoints ─────────────────────────────────────────────────────

@router.get("/esg/dashboard")
def esg_dashboard(_: Any = Depends(get_current_user)):
    return _esg_get("/api/v1/esg/dashboard")


@router.get("/esg/compliance")
def esg_compliance(_: Any = Depends(get_current_user)):
    return _esg_get("/api/v1/compliance/status")
