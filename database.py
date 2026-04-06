from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, DeclarativeBase
from typing import Generator
import redis as _redis

from config import settings

# ── SQLAlchemy ────────────────────────────────────────────────────────────────
_is_sqlite = settings.DATABASE_URL.startswith("sqlite")
_pool_kwargs = {} if _is_sqlite else {"pool_size": 10, "max_overflow": 20}
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=not _is_sqlite,  # SQLite doesn't need ping
    **_pool_kwargs,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def get_db() -> Generator:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ── Redis ─────────────────────────────────────────────────────────────────────
redis_client: _redis.Redis = _redis.from_url(
    settings.REDIS_URL,
    decode_responses=True,
    socket_connect_timeout=3,
)


def check_redis() -> bool:
    try:
        redis_client.ping()
        return True
    except Exception:
        return False


def check_db() -> bool:
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return True
    except Exception:
        return False
