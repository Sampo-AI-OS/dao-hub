from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import field_validator
from typing import List


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # Database
    DATABASE_URL: str = "postgresql://dao_user:dao_password@localhost:5432/dao_governance"

    # JWT
    JWT_SECRET: str
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # CORS — comma-separated origins in .env,  e.g. "http://localhost:3000,http://localhost:5173"
    CORS_ORIGINS: str = "http://localhost:3000"

    @field_validator("CORS_ORIGINS", mode="before")
    @classmethod
    def parse_cors(cls, v: str) -> str:
        return v  # stored as raw string; split on use

    def get_cors_origins(self) -> List[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]

    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"
    REDIS_CACHE_TTL_SECONDS: int = 30

    # Scheduler
    SCHEDULER_INTERVAL_SECONDS: int = 60

    # Webhook (optional — leave blank to disable)
    WEBHOOK_URL: str = ""
    WEBHOOK_SECRET: str = ""

    # Ethics Engine (Node #2)
    ETHICS_ENGINE_URL: str = "http://app_ethics:8000"
    ETHICS_ENGINE_ADMIN_PASSWORD: str = "changeme"

    # Gold Market Intelligence (Node #4)
    GOLD_MARKET_URL: str = "http://host.docker.internal:8005"
    GOLD_MARKET_ADMIN_PASSWORD: str = "changeme"

    # Renewable Energy Trading (Node #1)
    ENERGY_TRADING_URL: str = "http://host.docker.internal:8001"

    # Emerging Market Analytics (Node #3)
    EMERGING_MARKETS_URL: str = "http://host.docker.internal:8002"

    # EITN Mining ESG Monitor (Node #6)
    ESG_MONITOR_URL: str = "http://host.docker.internal:8007"
    ESG_MONITOR_ADMIN_PASSWORD: str = "changeme"

    # Geopolitical Risk AI Scrambler (Node #10)
    GEORISK_URL: str = "http://host.docker.internal:8010"

    # Supply Chain Audit Ledger (Node #5)
    SUPPLY_CHAIN_URL: str = "http://host.docker.internal:8003"

    # Digital Twin IoT Bridge (Node #9)
    DIGITAL_TWIN_URL: str = "http://host.docker.internal:8008"
    DIGITAL_TWIN_ADMIN_PASSWORD: str = "changeme"

    # Dynamic Resilience Energy Suite — DRES (host ports 8011-8018)
    DRES_DATA_URL: str = "http://host.docker.internal:8011"
    DRES_ANALYTICS_URL: str = "http://host.docker.internal:8013"
    DRES_OPTIMIZATION_URL: str = "http://host.docker.internal:8014"
    DRES_GEOTHERMAL_URL: str = "http://host.docker.internal:8015"
    DRES_ORCHESTRATION_URL: str = "http://host.docker.internal:8018"
    DRES_MICROGRID_URL: str = "http://host.docker.internal:8012"


settings = Settings()
