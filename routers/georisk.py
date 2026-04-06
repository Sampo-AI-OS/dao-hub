# routers/georisk.py
"""Proxy to the Geopolitical Risk AI Scrambler node (opp_06ecdd1d8e, port 8010)."""
from typing import Any, Dict

import httpx
from fastapi import APIRouter, Depends, HTTPException, Request, status

from auth import get_current_user
from config import settings

router = APIRouter(prefix="/georisk")

_TOKEN_CACHE: Dict[str, str] = {}


def _get_token() -> str:
    if _TOKEN_CACHE.get("t"):
        return _TOKEN_CACHE["t"]
    try:
        r = httpx.post(
            f"{settings.GEORISK_URL}/api/v1/auth/token",
            data={"username": "admin", "password": "changeme"},
            timeout=10,
        )
        r.raise_for_status()
        _TOKEN_CACHE["t"] = r.json()["access_token"]
        return _TOKEN_CACHE["t"]
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                            detail=f"Georisk node unreachable: {e}")


def _get(path: str) -> Any:
    try:
        r = httpx.get(f"{settings.GEORISK_URL}{path}",
                      headers={"Authorization": f"Bearer {_get_token()}"}, timeout=10)
        if r.status_code == 401:
            _TOKEN_CACHE.clear()
            r = httpx.get(f"{settings.GEORISK_URL}{path}",
                          headers={"Authorization": f"Bearer {_get_token()}"}, timeout=10)
        r.raise_for_status()
        return r.json()
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/events")
def events(_user=Depends(get_current_user)):
    return _get("/api/v1/events")


@router.get("/events/active")
def active_events(_user=Depends(get_current_user)):
    return _get("/api/v1/events/active")


@router.get("/events/{event_id}")
def event_detail(event_id: int, _user=Depends(get_current_user)):
    return _get(f"/api/v1/events/{event_id}")


@router.get("/risk/countries")
def country_risks(_user=Depends(get_current_user)):
    return _get("/api/v1/risk/countries")


@router.get("/risk/summary")
def risk_summary(_user=Depends(get_current_user)):
    return _get("/api/v1/risk/summary")


@router.get("/news")
def news(_user=Depends(get_current_user)):
    return _get("/api/v1/news")


@router.get("/supply-chain/routes")
def supply_chain_routes(_user=Depends(get_current_user)):
    return _get("/api/v1/supply-chain/routes")


@router.post("/risk/analyze")
def analyze_risk(request_body: dict, _user=Depends(get_current_user)):
    try:
        r = httpx.post(
            f"{settings.GEORISK_URL}/api/v1/risk/analyze",
            json=request_body,
            headers={"Authorization": f"Bearer {_get_token()}"},
            timeout=10,
        )
        r.raise_for_status()
        return r.json()
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))
