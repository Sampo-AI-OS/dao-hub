# routers/digital_twin.py
"""
Proxy router for the Digital Twin tab.
Combines two data sources:
  - opp_f6aaccf54a  Digital Twin IoT Bridge  (port 8008, JWT auth)
  - DRES            Dynamic Resilience Energy Suite (ports 8011-8018, no auth)
"""
from typing import Any, Dict

import httpx
from fastapi import APIRouter, Depends, HTTPException, status

from auth import get_current_user
from config import settings

router = APIRouter(prefix="/digital-twin")

# ── Token cache for Digital Twin IoT Bridge ────────────────────────────────────
_DT_TOKEN: Dict[str, str] = {}


def _dt_token() -> str:
    if _DT_TOKEN.get("t"):
        return _DT_TOKEN["t"]
    try:
        r = httpx.post(
            f"{settings.DIGITAL_TWIN_URL}/api/v1/auth/token",
            data={"username": "admin", "password": settings.DIGITAL_TWIN_ADMIN_PASSWORD},
            timeout=10,
        )
        r.raise_for_status()
        _DT_TOKEN["t"] = r.json()["access_token"]
        return _DT_TOKEN["t"]
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                            detail=f"Digital Twin node unreachable: {e}")


def _dt_get(path: str) -> Any:
    """Authenticated GET to Digital Twin IoT Bridge."""
    try:
        r = httpx.get(
            f"{settings.DIGITAL_TWIN_URL}{path}",
            headers={"Authorization": f"Bearer {_dt_token()}"},
            timeout=10,
        )
        if r.status_code == 401:
            _DT_TOKEN.clear()
            r = httpx.get(
                f"{settings.DIGITAL_TWIN_URL}{path}",
                headers={"Authorization": f"Bearer {_dt_token()}"},
                timeout=10,
            )
        r.raise_for_status()
        return r.json()
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


def _dres_get(base_url: str, path: str) -> Any:
    """Unauthenticated GET to a DRES microservice."""
    try:
        r = httpx.get(f"{base_url}{path}", timeout=10)
        r.raise_for_status()
        return r.json()
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"DRES unreachable ({base_url}): {e}")


# ── Digital Twin IoT Bridge endpoints ─────────────────────────────────────────

@router.get("/twins")
def get_twins(_user=Depends(get_current_user)):
    """All digital twins with current status."""
    return _dt_get("/api/v1/twins")


@router.get("/twins/{twin_id}")
def get_twin(twin_id: int, _user=Depends(get_current_user)):
    """Single twin full detail."""
    return _dt_get(f"/api/v1/twins/{twin_id}")


@router.get("/twins/{twin_id}/state")
def get_twin_state(twin_id: int, _user=Depends(get_current_user)):
    return _dt_get(f"/api/v1/twins/{twin_id}/state")


@router.get("/anomalies")
def get_anomalies(_user=Depends(get_current_user)):
    """All active anomalies across all twins."""
    return _dt_get("/api/v1/anomalies")


@router.get("/dashboard")
def get_iot_dashboard(_user=Depends(get_current_user)):
    """IoT Bridge summary stats."""
    return _dt_get("/api/v1/dashboard")


@router.get("/semantic/concepts")
def get_semantic_concepts(_user=Depends(get_current_user)):
    """IEC CDD semantic concepts (13 entries)."""
    return _dt_get("/api/v1/semantic/concepts")


# ── DRES endpoints ─────────────────────────────────────────────────────────────

@router.get("/dres/geothermal")
def dres_geothermal(_user=Depends(get_current_user)):
    """Geothermal plant — PID controller state, MW output, temperature, pressure."""
    return _dres_get(settings.DRES_GEOTHERMAL_URL, "/status")


@router.get("/dres/predictions")
def dres_predictions(_user=Depends(get_current_user)):
    """ML energy forecasts (solar, grid) and risk assessments."""
    return _dres_get(settings.DRES_ANALYTICS_URL, "/predictions")


@router.get("/dres/optimize")
def dres_optimize(_user=Depends(get_current_user)):
    """Dynamic optimization plan for the microgrid."""
    return _dres_get(settings.DRES_OPTIMIZATION_URL, "/optimize")


@router.get("/dres/devices")
def dres_devices(_user=Depends(get_current_user)):
    """Microgrid devices — batteries, solar panels, status."""
    return _dres_get(settings.DRES_MICROGRID_URL, "/devices")


@router.get("/dres/orchestration")
def dres_orchestration(_user=Depends(get_current_user)):
    """Orchestration service status and last executed plan."""
    return _dres_get(settings.DRES_ORCHESTRATION_URL, "/status")


@router.get("/dres/environment")
def dres_environment(_user=Depends(get_current_user)):
    """Combined environmental data — weather, seismic, flood from DRES data integration."""
    return _dres_get(settings.DRES_DATA_URL, "/combined_data")
