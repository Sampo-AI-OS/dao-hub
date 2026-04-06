from contextlib import asynccontextmanager
import structlog

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import settings
from database import Base, engine, check_db, check_redis

log = structlog.get_logger()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # ── Startup ───────────────────────────────────────────────────────────────
    Base.metadata.create_all(bind=engine)
    log.info("database_tables_ready")

    # Start background scheduler
    from tasks import start_scheduler, stop_scheduler
    start_scheduler()
    log.info("scheduler_started")

    yield

    # ── Shutdown ──────────────────────────────────────────────────────────────
    stop_scheduler()
    log.info("scheduler_stopped")


app = FastAPI(
    title="DAO Governance API",
    version="1.0.0",
    docs_url="/api/v1/docs",
    redoc_url="/api/v1/redoc",
    openapi_url="/api/v1/openapi.json",
    lifespan=lifespan,
)

# ── Middleware ────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_cors_origins(),
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

# ── Prometheus instrumentation ────────────────────────────────────────────────
from prometheus_fastapi_instrumentator import Instrumentator
Instrumentator().instrument(app).expose(app, endpoint="/api/v1/metrics/prometheus")

# ── Rate limiting ─────────────────────────────────────────────────────────────
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# ── Routers ───────────────────────────────────────────────────────────────────
from routers import auth, metrics, vesting, tokens, proposals, audit, webhooks, ws, ecosystem, ethics, gold, markets, georisk, supply_chain, digital_twin

API_PREFIX = "/api/v1"

app.include_router(auth.router,       prefix=API_PREFIX, tags=["auth"])
app.include_router(metrics.router,    prefix=API_PREFIX, tags=["metrics"])
app.include_router(vesting.router,    prefix=API_PREFIX, tags=["vesting"])
app.include_router(tokens.router,     prefix=API_PREFIX, tags=["tokens"])
app.include_router(proposals.router,  prefix=API_PREFIX, tags=["proposals"])
app.include_router(audit.router,      prefix=API_PREFIX, tags=["audit"])
app.include_router(webhooks.router,   prefix=API_PREFIX, tags=["webhooks"])
app.include_router(ws.router,         tags=["websocket"])
app.include_router(ecosystem.router,  prefix=API_PREFIX, tags=["ecosystem"])
app.include_router(ethics.router,     prefix=API_PREFIX, tags=["ethics"])
app.include_router(gold.router,       prefix=API_PREFIX, tags=["gold"])
app.include_router(markets.router,    prefix=API_PREFIX, tags=["markets"])
app.include_router(georisk.router,    prefix=API_PREFIX, tags=["georisk"])
app.include_router(supply_chain.router, prefix=API_PREFIX, tags=["supply-chain"])
app.include_router(digital_twin.router, prefix=API_PREFIX, tags=["digital-twin"])


@app.get("/health", tags=["system"])
async def health():
    db_ok = check_db()
    redis_ok = check_redis()
    status = "healthy" if db_ok and redis_ok else "degraded"
    return {
        "status": status,
        "database": "ok" if db_ok else "unavailable",
        "redis": "ok" if redis_ok else "unavailable",
    }


@app.get("/", tags=["system"])
async def root():
    return {"message": "DAO Governance API", "docs": "/api/v1/docs"}
