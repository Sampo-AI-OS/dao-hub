# routers/gold.py
"""
Proxy to the Gold Market Intelligence node (opp_f863531d90, port 8005).
Exposes gold price, risk analytics, HFT signals, and forecasts
inside the DAO Hub governance dashboard.
"""
from typing import Any, Dict, List

import httpx
from fastapi import APIRouter, Depends, HTTPException, status

from auth import get_current_user
from config import settings

router = APIRouter(prefix="/gold")

_TOKEN_CACHE: Dict[str, str] = {}


def _get_gold_token() -> str:
    cached = _TOKEN_CACHE.get("token")
    if cached:
        return cached
    try:
        resp = httpx.post(
            f"{settings.GOLD_MARKET_URL}/api/v1/auth/token",
            data={"username": "admin", "password": settings.GOLD_MARKET_ADMIN_PASSWORD},
            timeout=10,
        )
        resp.raise_for_status()
        token = resp.json()["access_token"]
        _TOKEN_CACHE["token"] = token
        return token
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Gold Market node unreachable: {exc}",
        )


def _gold_get(path: str) -> Any:
    token = _get_gold_token()
    try:
        resp = httpx.get(
            f"{settings.GOLD_MARKET_URL}{path}",
            headers={"Authorization": f"Bearer {token}"},
            timeout=10,
        )
        if resp.status_code == 401:
            _TOKEN_CACHE.clear()
            token = _get_gold_token()
            resp = httpx.get(
                f"{settings.GOLD_MARKET_URL}{path}",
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
            detail=f"Gold Market node error: {exc}",
        )


@router.get("/market/latest", response_model=Dict)
def gold_market_latest(_user=Depends(get_current_user)):
    """Current gold price, 24h change, volume and trend."""
    return _gold_get("/api/v1/market/latest")


@router.get("/market/prices", response_model=List[Dict])
def gold_price_history(limit: int = 30, _user=Depends(get_current_user)):
    """Historical gold price records."""
    return _gold_get(f"/api/v1/market/prices?limit={limit}")


@router.get("/risk/analysis", response_model=Dict)
def gold_risk_analysis(_user=Depends(get_current_user)):
    """VaR, CVaR, Sharpe ratio, max drawdown, volatility."""
    return _gold_get("/api/v1/risk/analysis")


@router.get("/hft/signals", response_model=Dict)
def gold_hft_signals(_user=Depends(get_current_user)):
    """Latest HFT trade signal: RSI, MACD, Bollinger bands."""
    return _gold_get("/api/v1/hft/signals")


@router.get("/intelligence/metrics", response_model=Dict)
def gold_intelligence_metrics(_user=Depends(get_current_user)):
    """Aggregate intelligence metrics: price records, signals, strategies."""
    return _gold_get("/api/v1/intelligence/metrics")


@router.post("/market/forecast", response_model=Dict)
def gold_forecast(payload: Dict, _user=Depends(get_current_user)):
    """Price forecast for given horizon."""
    try:
        token = _get_gold_token()
        resp = httpx.post(
            f"{settings.GOLD_MARKET_URL}/api/v1/market/forecast",
            headers={"Authorization": f"Bearer {token}"},
            json=payload,
            timeout=15,
        )
        resp.raise_for_status()
        return resp.json()
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Gold Market forecast error: {exc}",
        )


@router.get("/hft/signals/history", response_model=List[Dict])
def gold_hft_history(_user=Depends(get_current_user)):
    """Historical HFT signals list."""
    data = _gold_get("/api/v1/hft/signals/history")
    if isinstance(data, dict) and "value" in data:
        return data["value"]
    return data
