# DAO Governance Hub

![Python](https://img.shields.io/badge/Python-3.12-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688)
![React](https://img.shields.io/badge/React-18-61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791)
![Redis](https://img.shields.io/badge/Redis-7-DC382D)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED)
![Nodes](https://img.shields.io/badge/nodes-11%20online-brightgreen)
![DRES](https://img.shields.io/badge/DRES-8%20services-orange)
![Containers](https://img.shields.io/badge/containers-31%20running-brightgreen)
![Tests](https://img.shields.io/badge/tests-27%20passed-brightgreen)

Large-scale decentralized autonomous organization infrastructure. This public edition focuses on the hub, the dashboard, and the orchestration layer.

The system brings together 11 specialized nodes, 8 DRES energy microservices, and an industrial IoT digital-twin layer covering token vesting, governance proposals, ethics AI, gold-market intelligence, renewable energy, geopolitical risk analysis, supply-chain visibility, digital twins, flood alerts, and more.

This repository presents DAO Hub's governance and orchestration layer, dashboard, media, architecture context, and selected showcase components from the surrounding ecosystem.

For node components, the goal is not to hide the existence of the ecosystem but to present it safely. That is why selected nodes can be represented through redacted API contracts, schema examples, UI fragments, component descriptions, and screenshots without exposing the full engine or the highest-leverage implementation details.

The first of these public-safe samples are collected in `showcase-components/`, which includes both an integration map and redacted example payloads for node and DRES connections.

Because this is an unusually large repository, it also includes a dedicated strategic companion document, `ECOSYSTEM_POTENTIAL.md`, explaining why DAO Hub functions as a flagship-style release within the broader Sampo AI OS ecosystem.

To understand how the surrounding nodes should be positioned around DAO Hub over time, see `ECOSYSTEM_RELEASE_PATH.md`.

## Published Satellite Repositories

DAO Hub is no longer standing alone in the public portfolio. The surrounding public satellite set currently includes:

- `dao-ethics-engine` — consensus and ethics reasoning node
- `dao-supply-chain-ledger` — provenance and event-ledger node
- `dao-digital-twin-bridge` — digital twin and telemetry node
- `dao-emerging-market-analytics` — market and portfolio analytics node
- `dao-mining-esg-monitor` — mining ESG and compliance node
- `dao-renewable-energy-trading` — renewable energy market and trading node
- `dao-geopolitical-risk-scrambler` — geopolitical intelligence and route-risk node

This means Wave 1, Wave 2, and the first visible Wave 3 satellite are now publicly represented around DAO Hub.

## Interface Snapshot

DAO Hub login surface:

![DAO Hub Login](media/screenshots/Screenshot%202026-04-02%20180510.png)

Governance and ethics review view:

![DAO Hub Governance View](media/screenshots/EU%20AI%20ACT.jpeg)

## Recommended Evaluation Order

If you want to evaluate this repository quickly as a portfolio flagship, use this order:

1. Read this README for the governance hub overview.
2. Open `ECOSYSTEM_POTENTIAL.md` for the ecosystem-level strategic interpretation.
3. Review `showcase-components/` for public-safe node and DRES integration slices.
4. Review screenshots in `media/screenshots/` and the walkthrough video in `media/video/`.

## Media

This repository includes public showcase media that makes the ecosystem legible faster than code alone:

- screenshots in `media/screenshots/`
- walkthrough video in `media/video/DAO2.mp4`
- supporting visual material tied to governance and ethics framing

## Flagship Capability Cards

For a fast strategic read across the most important public-safe node and DRES surfaces, see `showcase-components/FLAGSHIP_CAPABILITY_CARDS.md`.

---

## Ecosystem Overview — 11 DAO Nodes

| # | Project ID | Node | Port | Category |
|---|------------|------|------|----------|
| 1 | `opp_6765893d3f` | **DAO Governance Hub** (this repo) | 3080 / 8000 | Governance |
| 2 | `opp_f435a1744f` | Multi-Agent AI Consensus + Ethics | 8006 | AI Consensus |
| 3 | `opp_185f7e93c0` | Emerging Market Analytics | 8002 | Finance |
| 4 | `opp_f863531d90` | Gold Market Intelligence | 8005 | Data Oracle |
| 5 | `opp_e82d783afe` | Supply Chain Audit Ledger | 8003 | Supply Chain |
| 6 | `opp_ed05caecd0` | Climate Governance AI | 8004 | ESG |
| 7 | `opp_6e413bb7f7` | EITN Mining ESG Monitor | 8007 | ESG |
| 8 | `opp_eb9c10fda1` | Renewable Energy Trading | 8001 | Energy |
| 9 | `opp_f6aaccf54a` | **Digital Twin IoT Bridge** | 8008 | Data Oracle / IoT |
| 10 | `opp_2db957dba5` | Quantum Identity Protocol | 8009 | Identity |
| 11 | `opp_06ecdd1d8e` | Geopolitical Risk AI Scrambler | 8010 | Data Oracle |

---

## DRES — Dynamic Resilience Energy Suite

Eight separate energy microservices, their own Docker containers, and a Kafka event backbone:

DRES is documented here as ecosystem context. This repository focuses on the hub-facing architecture and interfaces rather than packaging every connected service in full.

The same rule applies to nodes: the public edition can include selected showcase slices, but not the full service implementation of every connected system.

| Service | Port | Role |
|---------|------|------|
| `dres-data-integration` | 8011 | Weather and flood data (78% flood risk, water level 7.8 m) |
| `dres-microgrid-controller` | 8012 | Battery `battery_01` (charging, 75% state of charge) |
| `dres-predictive-analytics` | 8013 | ML forecasts: solar +24.8 kWh, grid-outage risk 85% |
| `dres-dynamic-optimization` | 8014 | Optimization-plan generation |
| `dres-geothermal-stability` | 8015 | PID control: 74.95 MW output, 108 °C |
| `dres-lorawan-integration` | 8016 | LoRaWAN IoT sensor bridge |
| `dres-audit-log` | 8017 | Event log |
| `dres-orchestration` | 8018 | Plan execution |
| Kafka | 9092 | Event backbone |
| Zookeeper | — | Kafka coordinator |
| Redis | 6379 | DRES cache |

---

## Digital Twins — IoT Bridge (Port 8008)

An IEC 61360 / AAS-submodel-compatible bridge with SQLite persistence and JWT authentication.

| Twin | Asset | Telemetry | Active Alerts |
|------|-------|-----------|---------------|
| 1 | Industrial Robot ARM-7X (KUKA) | 99 records | 8 (overheating, torque fault) |
| 2 | Wind Turbine WT-NE-004 (Vestas) | 249 records | 9 (storm at 28.4 m/s, rotor overspeed, power spike) |
| 3 | HVAC Unit HVAC-B2-03 (Carrier) | 145 records | 3 (compressor overpressure at 24.8 bar) |
| 4 | Conveyor Belt CB-LINE-12 (Siemens) | 145 records | 3 (motor overcurrent at 97 A, vibration at 11.82 mm/s²) |

**Total: 638 telemetry records, 23 active alerts**

---

## Dashboard — 8 Tabs

### Metrics
Real-time ecosystem metrics over WebSocket connections. TVL, staking, and liquidity time-series views.

### Vesting
Token-vesting automation. Define conditions that release tokens automatically once thresholds are met. Supports all major operators (`>`, `<`, `>=`, `<=`, `==`, `!=`). Example: _"Release 10,000 DGT tokens when TVL exceeds EUR 5M."_

### Proposals
DAO governance proposals. Create proposals, vote (`for` / `against` / `abstain`), define quorum thresholds, and let the system resolve status automatically after the deadline.

### Ethics
Multi-Agent AI ethics engine (`opp_f435a1744f`, port 8006). Gini coefficient, broad ethics analysis, and consensus history. Click a row to inspect the full analysis.

### Markets
A four-layer market view:
- **Gold** — Monte Carlo forecasting, HFT signal history, FRED macro indicators (`opp_f863531d90`)
- **Energy** — merit-order optimization and renewable-energy trading (`opp_eb9c10fda1`)
- **Markets** — emerging-market analytics and portfolios (`opp_185f7e93c0`)
- **ESG** — mining-site ESG reporting, CDP registry, and emissions data (`opp_6e413bb7f7`)

### Ecosystem
All 11 nodes grouped visually by category, with live status, telemetry indicators, and expandable detail panels.

### Supply Chain
Geopolitical risk analysis and supply-chain monitoring:
- **Map** — interactive world map (`react-simple-maps`) with 27 country risk classifications, 7 active geopolitical event markers, and 7 supply-chain routes where red indicates disruption
- **Events** — Iran/Hormuz, Red Sea, Russia-Ukraine, Taiwan, ESMA regulation, and similar events with severity scores, sector tags, and market-impact notes
- **Routes** — Qatar LNG to Rotterdam, Saudi oil to Italy, Singapore to Helsinki, and others with disruption percentages, extra delay, and rerouting guidance
- **News** — AI-tagged sentiment and supply-chain relevance scoring

### Digital Twin
DRES integrations and industrial IoT digital twins across four subtabs:
- **Twins** — live status cards for four industrial assets (Robot, Wind Turbine, HVAC, Conveyor Belt)
- **Energy** — DRES energy dashboard with animated battery state, weather data, **flood alert** (78% risk), geothermal PID status, and LoRaWAN sensors
- **Anomalies** — all 23 active alerts in a table with feature, current value, expected range, z-score, and severity
- **Optimize** — DRES optimization plans, orchestration, and audit-log context

---

## Architecture

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│  React 18 Dashboard  (Tailwind CSS, Recharts, react-simple-maps)           │
│  Tabs: Metrics | Vesting | Proposals | Ethics | Markets | Ecosystem        │
│         Supply Chain | Digital Twin                                        │
└────────────────────────────┬────────────────────────────────────────────────┘
                             │ HTTP / WebSocket
┌────────────────────────────▼────────────────────────────────────────────────┐
│  FastAPI 0.115  /api/v1/    (DAO Hub — opp_6765893d3f, port 8000)          │
│  auth · metrics · vesting · tokens · proposals · audit · webhooks · ws    │
│  ecosystem · ethics · gold · markets · georisk · supply-chain · digital-twin │
│  slowapi rate limiting · prometheus instrumentation                        │
└───┬──────────────────────────┬──────────────────────────────────────────────┘
    │ SQLAlchemy 2.0            │ redis-py
┌───▼──────┐             ┌─────▼──────┐
│PostgreSQL│             │  Redis 7   │
│    15    │             │ cache+pub  │
└──────────┘             └────────────┘
    │
    │   DAO ecosystem nodes (host.docker.internal)
    ├── :8001  Renewable Energy Trading      (opp_eb9c10fda1)
    ├── :8002  Emerging Market Analytics     (opp_185f7e93c0)
    ├── :8003  Supply Chain Audit Ledger     (opp_e82d783afe)
    ├── :8004  Climate Governance AI         (opp_ed05caecd0)
    ├── :8005  Gold Market Intelligence      (opp_f863531d90)
    ├── :8006  Multi-Agent AI Consensus      (opp_f435a1744f)
    ├── :8007  EITN Mining ESG Monitor       (opp_6e413bb7f7)
    ├── :8008  Digital Twin IoT Bridge       (opp_f6aaccf54a)  <- SQLite / IEC 61360
    ├── :8009  Quantum Identity Protocol     (opp_2db957dba5)
    └── :8010  Geopolitical Risk AI Scrambler (opp_06ecdd1d8e)
    │
    │   DRES — Dynamic Resilience Energy Suite
    ├── :8011  dres-data-integration         (weather + flood data)
    ├── :8012  dres-microgrid-controller     (battery battery_01)
    ├── :8013  dres-predictive-analytics     (ML forecasts)
    ├── :8014  dres-dynamic-optimization     (optimization plans)
    ├── :8015  dres-geothermal-stability     (PID 75 MW)
    ├── :8016  dres-lorawan-integration      (IoT sensors)
    ├── :8017  dres-audit-log
    ├── :8018  dres-orchestration
    └── :9092  Kafka + Zookeeper + Redis
```

---

## Technology Stack

| Component | Technology |
|---|---|
| Backend | FastAPI 0.115, Python 3.12 |
| Database | PostgreSQL 15, SQLAlchemy 2.0, Alembic |
| IoT Bridge DB | SQLite (IEC 61360 / AAS submodels) |
| Cache / Realtime | Redis 7 (cache + pub/sub), 2 instances |
| Event Backbone | Apache Kafka + Zookeeper |
| Authentication | JWT (`python-jose`), bcrypt, RBAC |
| Background Scheduler | APScheduler 3.11 |
| Webhook Security | HMAC-SHA256 (`httpx`) |
| Rate Limiting | slowapi |
| Logging | structlog (JSON) |
| Monitoring | Prometheus + Grafana |
| Frontend | React 18, Tailwind CSS 3, Recharts |
| Map Layer | react-simple-maps 3.0, topojson-client 3.1 |
| Tests | pytest 8, SQLite in-memory, 27 tests |
| Containers | Docker multi-stage, Docker Compose |

---

## User Roles

| Role | Permissions |
|---|---|
| `admin` | All operations: user management, tokens, proposals, webhooks, metrics, audit |
| `governor` | Metrics, tokens, proposals, voting, vesting evaluation |
| `observer` | Read-only access to metrics, tokens, and proposals |

---

## Quick Start — Docker

**Requirements:** Docker Desktop installed. The hub stack can be run directly from this repository. Some proxy and ecosystem views become richer when the surrounding node services are available separately.

```bash
cp .env.example .env
# Set JWT_SECRET, for example:
# python -c "import secrets; print(secrets.token_hex(32))"

docker compose up --build -d
```

If host ports are already in use, override them in `.env` before launch:

```text
APP_PORT=18000
FRONTEND_PORT=13080
PROMETHEUS_PORT=19090
GRAFANA_PORT=13001
```

| Service | Address |
|---|---|
| Dashboard (React) | http://localhost:3080 |
| Backend API + Swagger | http://localhost:8000/api/v1/docs |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3001 (admin/admin) |

```bash
docker compose down
docker compose down -v
```

---

## First Sign-In

Public edition note: the default credentials below are demo defaults only and must be changed before any real deployment.

| Username | Password | Role |
|---|---|---|
| `admin` | `changeme` | admin |

---

## Project Structure

Below is the main structure of the repository. The hub stays centered on governance, orchestration, dashboarding, and ecosystem-facing integration points.

```text
dao-hub/
├── main.py                    FastAPI application, lifespan, middleware
├── config.py                  Pydantic settings, node and DRES URLs
├── database.py                SQLAlchemy engine, Redis client, health check
├── auth.py                    JWT, bcrypt, RBAC require_role()
├── models.py                  SQLAlchemy ORM models (11 tables)
├── schemas.py                 Pydantic request/response schemas
├── tasks.py                   APScheduler, vesting evaluation, webhook dispatch
├── requirements.txt           Pinned Python dependencies
├── Dockerfile                 Multi-stage backend image
├── Dockerfile.frontend        Multi-stage frontend image (nginx)
├── docker-compose.yml         app, db, redis, frontend, prometheus, grafana
├── .env.example               Environment-variable template
├── .dockerignore
├── .gitignore
│
├── routers/
│   ├── auth.py                Registration and login
│   ├── metrics.py             Ecosystem metrics and Redis cache
│   ├── vesting.py             Vesting evaluation and history
│   ├── tokens.py              Token CRUD and vesting conditions
│   ├── proposals.py           Governance proposals and voting
│   ├── audit.py               Immutable audit log
│   ├── webhooks.py            Webhook configuration
│   ├── ws.py                  WebSocket realtime metrics
│   ├── ecosystem.py           Ecosystem node coordination
│   ├── ethics.py              Proxy -> ethics node (8006)
│   ├── gold.py                Proxy -> gold node (8005)
│   ├── markets.py             Proxy -> energy (8001), markets (8002), ESG (8007)
│   ├── georisk.py             Proxy -> geopolitical-risk node (8010)
│   ├── supply_chain.py        Proxy -> supply-chain node (8003)
│   └── digital_twin.py        Proxy -> IoT Bridge (8008) and DRES (8011-8018)
│
├── alembic/
│   ├── env.py
│   └── versions/0001_initial_schema_and_seed.py
│
├── monitoring/
│   ├── prometheus.yml
│   └── grafana/provisioning/datasources/prometheus.yml
│
├── tests/
│   ├── conftest.py            Pytest fixtures, SQLite in-memory
│   ├── test_auth.py           Registration, JWT, RBAC (6 tests)
│   ├── test_metrics.py        Metrics and validation (4 tests)
│   ├── test_vesting.py        Six operators, history (8 tests)
│   ├── test_proposals.py      Proposals and voting (5 tests)
│   └── test_webhooks.py       Webhook CRUD, HMAC (4 tests)
│
└── src/                       React frontend
    ├── package.json
    ├── tailwind.config.js
    ├── public/index.html
    └── src/
        ├── App.js             AuthContext, React Router v6
        ├── index.js / index.css
        ├── components/
        │   ├── Login.js       Login form
        │   ├── Dashboard.js   Main component with all 8 tabs
        │   └── Ecosystem.js   Node-card grid and category grouping
        └── services/
            └── api.js         Axios instance and 401 interceptor
```

---

## Testing

```bash
.venv\Scripts\pytest tests/ -v --tb=short
```

Tests use an in-memory SQLite database and do not require PostgreSQL or Redis.

---

## Webhook Integration

Webhooks are sent as HTTP POST requests with an HMAC-SHA256 signature in the `X-DAO-Signature` header.

```python
import hmac
import hashlib

def verify_signature(payload: bytes, signature: str, secret: str) -> bool:
    expected = hmac.new(secret.encode(), payload, hashlib.sha256).hexdigest()
    return hmac.compare_digest(f"sha256={expected}", signature)
```

---

## Security

- JWT tokens are signed with HMAC-SHA256 via `JWT_SECRET`
- passwords are hashed with bcrypt
- webhook calls are signed with HMAC-SHA256
- rate limiting is enforced through `slowapi`
- CORS is restricted through `CORS_ORIGINS`
- Docker runs as a non-root user (`appuser`)
- `.env` is excluded from version control through `.gitignore`

---

*Developed within [Sampo AI OS](https://github.com/Sampo-AI-OS) — governance hub, dashboard, media, and ecosystem orchestration context.*
