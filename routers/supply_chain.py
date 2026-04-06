# routers/supply_chain.py
"""Proxy to the Supply Chain Audit Ledger node (opp_e82d783afe, port 8003)."""
from typing import Any, Dict

import httpx
from fastapi import APIRouter, Depends, HTTPException, status

from auth import get_current_user
from config import settings

router = APIRouter(prefix="/supply-chain")

_TOKEN_CACHE: Dict[str, str] = {}


def _get_token() -> str:
    if _TOKEN_CACHE.get("t"):
        return _TOKEN_CACHE["t"]
    try:
        r = httpx.post(
            f"{settings.SUPPLY_CHAIN_URL}/api/v1/auth/token",
            data={"username": "admin", "password": "changeme"},
            timeout=10,
        )
        r.raise_for_status()
        _TOKEN_CACHE["t"] = r.json()["access_token"]
        return _TOKEN_CACHE["t"]
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                            detail=f"Supply Chain node unreachable: {e}")


def _get(path: str) -> Any:
    try:
        r = httpx.get(f"{settings.SUPPLY_CHAIN_URL}{path}",
                      headers={"Authorization": f"Bearer {_get_token()}"}, timeout=10)
        if r.status_code == 401:
            _TOKEN_CACHE.clear()
            r = httpx.get(f"{settings.SUPPLY_CHAIN_URL}{path}",
                          headers={"Authorization": f"Bearer {_get_token()}"}, timeout=10)
        r.raise_for_status()
        return r.json()
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/products")
def products(_user=Depends(get_current_user)):
    data = _get("/api/v1/products")
    if isinstance(data, dict) and "value" in data:
        return data["value"]
    return data


@router.get("/blockchain/status")
def blockchain_status(_user=Depends(get_current_user)):
    return _get("/api/v1/blockchain/status")
