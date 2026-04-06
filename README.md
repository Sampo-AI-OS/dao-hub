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

Laaja hajautetun autonomisen organisaation (DAO) hallinnointiinfrastruktuuri. Tämä public edition keskittyy hubiin, dashboardiin ja orkestrointikerrokseen.

Järjestelmä yhdistää 11 erikoissolmua, 8 DRES-energiamikropalvelua ja IoT-digitaalisten kaksoisolioiden kerroksen — token-vesting, hallintoehdotukset, etiikka-AI, kultamarkkinat, uusiutuva energia, geopoliittinen riskianalyysi, toimitusketjukartta, teollisuuden digitaaliset kaksoisoliot, tulvahälytykset ja paljon muuta.

Tämä portfoliohakemistossa oleva versio toimii kuratoituna public-edition-työkopiona. Julkiseen GitHub-julkaisuun ei ole tarkoitus viedä koko ekosysteemin kaikkea lähdekoodia sellaisenaan, vaan ensisijaisesti DAO Hubin oma governance- ja orchestration-kerros, dashboard, media, valittu arkkitehtuurinen konteksti sekä rajatut showcase-komponentit valituista nodeista.

Node-komponenttien osalta tavoite ei ole piilottaa kokonaisuutta, vaan näyttää sitä turvallisesti. Siksi valituista nodeista voidaan julkaista redaktoituja API-kontrakteja, skeemaesimerkkejä, käyttöliittymäfragmentteja, komponenttikuvauksia ja näyttökuvia ilman että koko taustamoottori tai korkean vivun toteutus tulee julkiseksi.

Ensimmäiset tällaiset public-safe makupalat on koottu kansioon `showcase-components/`, jossa näkyy sekä integraatiokartta että redaktoituja esimerkkipayload-muotoja node- ja DRES-yhteyksistä.

Koska kyseessä on poikkeuksellisen laaja kokonaisuus, tälle repositoriolle on myös erillinen strateginen taustadokumentti `ECOSYSTEM_POTENTIAL.md`, joka avaa miksi DAO Hub toimii koko Sampo AI OS -ekosysteemin flagship-tyyppisenä julkaisuna.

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

This repository includes public showcase media that helps make the ecosystem legible faster than code alone:

- screenshots in `media/screenshots/`
- walkthrough video in `media/video/DAO2.mp4`
- supporting visual material tied to governance and ethics framing

## Flagship Capability Cards

For a fast strategic read across the most important public-safe node and DRES surfaces, see `showcase-components/FLAGSHIP_CAPABILITY_CARDS.md`.

---

## Ekosysteemi — 11 DAO-solmua

| # | Projekti-ID | Solmu | Portti | Kategoria |
|---|-------------|-------|--------|-----------|
| 1 | `opp_6765893d3f` | **DAO Governance Hub** (tämä) | 3080 / 8000 | Hallinto |
| 2 | `opp_f435a1744f` | Multi-Agent AI Consensus + Ethics | 8006 | AI-konsensus |
| 3 | `opp_185f7e93c0` | Emerging Market Analytics | 8002 | Rahoitus |
| 4 | `opp_f863531d90` | Gold Market Intelligence | 8005 | Data Oracle |
| 5 | `opp_e82d783afe` | Supply Chain Audit Ledger | 8003 | Toimitusketju |
| 6 | `opp_ed05caecd0` | Climate Governance AI | 8004 | ESG |
| 7 | `opp_6e413bb7f7` | EITN Mining ESG Monitor | 8007 | ESG |
| 8 | `opp_eb9c10fda1` | Renewable Energy Trading | 8001 | Energia |
| 9 | `opp_f6aaccf54a` | **Digital Twin IoT Bridge** | 8008 | Data Oracle / IoT |
| 10 | `opp_2db957dba5` | Quantum Identity Protocol | 8009 | Identiteetti |
| 11 | `opp_06ecdd1d8e` | Geopolitical Risk AI Scrambler | 8010 | Data Oracle |

---

## DRES — Dynamic Resilience Energy Suite

8 erillistä energiamikropalvelua, omat Docker-kontit, Kafka-eventtiväylä:

Public edition -huomio: DRES kuvataan tässä ekosysteemikontekstina. Koko sisäinen palvelulogiikka ei oletusarvoisesti kuulu GitHub-julkaisuun.

Sama periaate koskee nodeja: julkiseen editioniin voidaan sisällyttää valikoituja showcase-viipaleita, mutta ei koko palvelukohtaista toteutusta.

| Palvelu | Portti | Tehtävä |
|---------|--------|---------|
| `dres-data-integration` | 8011 | Sää + tulvadata (78 % tulvariski, vedenkorkeus 7,8 m) |
| `dres-microgrid-controller` | 8012 | Akku battery_01 (latautuu, 75 % varaus) |
| `dres-predictive-analytics` | 8013 | ML-ennusteet: aurinkosähkö +24,8 kWh, verkkokatoriski 85 % |
| `dres-dynamic-optimization` | 8014 | Optimointisuunnitelmien generointi |
| `dres-geothermal-stability` | 8015 | PID-säätö: 74,95 MW tuotanto, 108 °C |
| `dres-lorawan-integration` | 8016 | LoRaWAN IoT -sensorisillta |
| `dres-audit-log` | 8017 | Tapahtumaloki |
| `dres-orchestration` | 8018 | Suunnitelmien toteutus |
| Kafka | 9092 | Eventtiväylä |
| Zookeeper | — | Kafka-koordinaattori |
| Redis | 6379 | DRES-välimuisti |

---

## Digitaaliset kaksoisoliot — IoT Bridge (portti 8008)

IEC 61360 / AAS-submodel -yhteensopiva silta, SQLite-tietokanta, JWT-autentikointi.

| Twin | Asset | Telemetria | Aktiiviset hälytykset |
|------|-------|-----------|----------------------|
| 1 | Industrial Robot ARM-7X (KUKA) | 99 tietuetta | 8 (ylikuumeneminen, virhe-momentti) |
| 2 | Wind Turbine WT-NE-004 (Vestas) | 249 tietuetta | 9 (myrsky 28,4 m/s, roottorin ylinopeus, tehopiikki) |
| 3 | HVAC Unit HVAC-B2-03 (Carrier) | 145 tietuetta | 3 (kompressorin ylipaine 24,8 bar) |
| 4 | Conveyor Belt CB-LINE-12 (Siemens) | 145 tietuetta | 3 (moottorin ylivirta 97 A, värähtely 11,82 mm/s²) |

**Yhteensä: 638 telemetriatietuetta, 23 aktiivista hälytystä**

---

## Dashboard — 8 välilehteä

### Metrics
Reaaliaikaiset ekosysteemimittarit WebSocket-yhteydellä. TVL, Staking, Liquidity -aika-akselikuvaajat.

### Vesting
Token vesting -automaatio. Aseta ehtoja joiden täyttyessä tokeneita vapautetaan automaattisesti. Tukee kaikkia operaattoreita (`>`, `<`, `>=`, `<=`, `==`, `!=`). Esimerkki: _"Kun TVL ylittää 5 M€, vapauta 10 000 DGT-tokenia"_.

### Proposals
DAO-hallintoehdotukset. Luo ehdotuksia, äänestä (`for` / `against` / `abstain`), aseta kvorumiraja. Järjestelmä ratkaisee tilan automaattisesti deadlinen jälkeen.

### Ethics
Multi-Agent AI -etiikkamoottori (`opp_f435a1744f`, portti 8006). Gini-kerroin, laaja-alainen etiikka-analyysi, konsensushistoria. Klikkaa riviä nähdäksesi täyden analyysikertoimen.

### Markets
Nelitasoinen markkinavälilehti:
- **Kulta** — Monte Carlo -ennuste, HFT-signaalihistoria, FRED-makroindikaattorit (`opp_f863531d90`)
- **Energia** — Merit order -optimointi, uusiutuvan energian kauppa (`opp_eb9c10fda1`)
- **Markkinat** — Kehittyvien markkinoiden analytiikka, portfoliot (`opp_185f7e93c0`)
- **ESG** — EITN-kaivosalueiden ESG-raportti, CDP-rekisteri, päästödata (`opp_6e413bb7f7`)

### Ecosystem
Kaikki 11 solmua visuaalisesti ryhmiteltyinä kategorioihin. Live-status, telemetriamittarit, expandable detail-panel.

### Supply Chain
Geopoliittinen riskianalyysi ja toimitusketjumonitorointi:
- **Kartta** — Interaktiivinen maailmankartta (react-simple-maps). 27 maan riskiluokitus värikoodattuna (vihreä → punainen). 7 aktiivista geopoliittista tapahtumaa markkereina. 7 toimitusketjureittiä kaarikuvioina, punainen = häiriintynyt.
- **Tapahtumat** — Iran/Hormuz, Punainenmeri, Venäjä-Ukraina, Taiwan, ESMA-sääntely jne. Vakavuuspisteet 1–10, sektori-tagit, hintavaikutukset energia/osakkeet/rahti.
- **Reitit** — Qatar LNG → Rotterdam, Saudi öljy → Italia, Singapore → Helsinki jne. Häiriöprosentti, lisäviive, uudelleenreitityssuositus.
- **Uutiset** — AI-luokiteltu sentimentti, toimitusketjurelevanssi-score.

### Digital Twin
DRES-integraatiot + IoT digitaaliset kaksoisoliot neljällä alivälilehdellä:
- **Twins** — Neljän teollisuusassetin live-tilakortti (Robot, Wind Turbine, HVAC, Conveyor Belt)
- **Energy** — DRES-energiadashboard: akkukortti animoitulla varauspalilla, säädata, **tulvahälytys** (78 % riski), geoterminen PID-säätö, LoRaWAN-sensorit
- **Anomalies** — Kaikki 23 aktiivista hälytystä taulukossa: ominaisuus, nykyarvo, odotettu alue, z-score, vakavuus
- **Optimize** — DRES-optimointisuunnitelmat, orkestrointi, auditointiloki

---

## Arkkitehtuuri

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  React 18 Dashboard  (Tailwind CSS, Recharts, react-simple-maps)            │
│  Tabs: Metrics | Vesting | Proposals | Ethics | Markets | Ecosystem         │
│         Supply Chain | Digital Twin                                         │
└────────────────────────────┬────────────────────────────────────────────────┘
                             │ HTTP / WebSocket
┌────────────────────────────▼────────────────────────────────────────────────┐
│  FastAPI 0.115  /api/v1/    (DAO Hub — opp_6765893d3f, portti 8000)         │
│  auth · metrics · vesting · tokens · proposals · audit · webhooks · ws     │
│  ecosystem · ethics · gold · markets · georisk · supply-chain · digital-twin│
│  slowapi rate-limiting · prometheus instrumentation                         │
└───┬──────────────────────────┬──────────────────────────────────────────────┘
    │ SQLAlchemy 2.0            │ redis-py
┌───▼──────┐             ┌─────▼──────┐
│PostgreSQL│             │  Redis 7   │
│    15    │             │ cache+pub  │
└──────────┘             └────────────┘
    │
    │   DAO Ecosystem Nodes (host.docker.internal)
    ├── :8001  Renewable Energy Trading      (opp_eb9c10fda1)
    ├── :8002  Emerging Market Analytics     (opp_185f7e93c0)
    ├── :8003  Supply Chain Audit Ledger     (opp_e82d783afe)
    ├── :8004  Climate Governance AI         (opp_ed05caecd0)
    ├── :8005  Gold Market Intelligence      (opp_f863531d90)
    ├── :8006  Multi-Agent AI Consensus      (opp_f435a1744f)
    ├── :8007  EITN Mining ESG Monitor       (opp_6e413bb7f7)
    ├── :8008  Digital Twin IoT Bridge       (opp_f6aaccf54a)  ← SQLite / IEC 61360
    ├── :8009  Quantum Identity Protocol     (opp_2db957dba5)
    └── :8010  Geopolit. Risk AI Scrambler   (opp_06ecdd1d8e)
    │
    │   DRES — Dynamic Resilience Energy Suite
    ├── :8011  dres-data-integration         (sää + tulvadata)
    ├── :8012  dres-microgrid-controller     (akku battery_01)
    ├── :8013  dres-predictive-analytics     (ML-ennusteet)
    ├── :8014  dres-dynamic-optimization     (optimointisuunnitelmat)
    ├── :8015  dres-geothermal-stability     (PID 75 MW)
    ├── :8016  dres-lorawan-integration      (IoT-sensorit)
    ├── :8017  dres-audit-log
    ├── :8018  dres-orchestration
    └── :9092  Kafka + Zookeeper + Redis
```

---

## Teknologiastack

| Komponentti | Teknologia |
|---|---|
| Backend | FastAPI 0.115, Python 3.12 |
| Tietokanta | PostgreSQL 15, SQLAlchemy 2.0, Alembic |
| IoT Bridge DB | SQLite (IEC 61360 / AAS-submodels) |
| Välimuisti / Realtime | Redis 7 (cache + pub/sub) — 2 instanssia |
| Eventtiväylä | Apache Kafka + Zookeeper |
| Autentikointi | JWT (python-jose), bcrypt, RBAC |
| Tausta-ajastin | APScheduler 3.11 |
| Webhook-turvallisuus | HMAC-SHA256 (httpx) |
| Rate limiting | slowapi |
| Lokitus | structlog (JSON) |
| Monitorointi | Prometheus + Grafana |
| Frontend | React 18, Tailwind CSS 3, Recharts |
| Kartta | react-simple-maps 3.0, topojson-client 3.1 |
| Testit | pytest 8, SQLite in-memory, 27 testiä |
| Konteinerit | Docker multi-stage, Docker Compose (3 compose-tiedostoa) |

---

## Käyttäjäroolit

| Rooli | Oikeudet |
|---|---|
| `admin` | Kaikki toiminnot: käyttäjähallinta, tokenit, ehdotukset, webhookit, metriikat, audit |
| `governor` | Metriikat, tokenit, ehdotukset, äänestys, vesting-arviointi |
| `observer` | Vain luku: metriikat, tokenit, ehdotukset |

---

## Pikaohje — Docker

**Vaatimukset:** Docker Desktop asennettuna. Hubin oma stack voidaan ajaa tästä curated editionista. Osa proxy- ja ekosysteeminäkymistä on suunniteltu toimimaan rikkaammin silloin, kun sisäiset taustasolmut ovat käytettävissä erikseen.

```bash
cd opp_6765893d3f
cp .env.example .env
# Aseta JWT_SECRET: python -c "import secrets; print(secrets.token_hex(32))"

docker compose up --build -d
```

If host ports are already in use, override them in `.env` before launch:

```text
APP_PORT=18000
FRONTEND_PORT=13080
PROMETHEUS_PORT=19090
GRAFANA_PORT=13001
```

| Palvelu | Osoite |
|---|---|
| Dashboard (React) | http://localhost:3080 |
| Backend API + Swagger | http://localhost:8000/api/v1/docs |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3001 (admin/admin) |

```bash
docker compose down       # pysäytä
docker compose down -v    # pysäytä ja poista datavolyymit
```

---

## Ensimmäinen kirjautuminen

Public edition note: the default credentials below are demo defaults only and must be changed before any real deployment.

| Käyttäjänimi | Salasana | Rooli |
|---|---|---|
| `admin` | `changeme` | admin |

---

## Projektirakenne

Alla on tämän siivotun public edition -työkopion pää­rakenne. Erilliset node- ja DRES-toteutukset on rajattu pois tästä kansiosta ja säilytetään sisäisesti erikseen.

```
opp_6765893d3f/
├── main.py                    # FastAPI-sovellus, lifespan, middleware
├── config.py                  # Pydantic BaseSettings, kaikki solmu- ja DRES-URL:t
├── database.py                # SQLAlchemy engine, Redis-client, health check
├── auth.py                    # JWT, bcrypt, RBAC require_role()
├── models.py                  # SQLAlchemy ORM -mallit (11 taulua)
├── schemas.py                 # Pydantic request/response -skeemat
├── tasks.py                   # APScheduler, vesting-arviointi, webhook-lähetys
├── requirements.txt           # Pinned Python-riippuvuudet
├── Dockerfile                 # Multi-stage backend-image
├── Dockerfile.frontend        # Multi-stage frontend-image (nginx)
├── docker-compose.yml         # 6 palvelua: app, db, redis, frontend, prometheus, grafana
├── .env.example               # Ympäristömuuttujien malli
├── .dockerignore
├── .gitignore
│
├── routers/
│   ├── auth.py                # Rekisteröinti + kirjautuminen
│   ├── metrics.py             # Ekosysteemimetriikat + Redis-cache
│   ├── vesting.py             # Vesting-arviointi + historia
│   ├── tokens.py              # Token CRUD + vesting-ehdot
│   ├── proposals.py           # Hallintoehdotukset + äänestys
│   ├── audit.py               # Muuttumaton audit-loki
│   ├── webhooks.py            # Webhook-konfiguraatiot
│   ├── ws.py                  # WebSocket reaaliaikaisille metriikoille
│   ├── ecosystem.py           # Ekosysteemisolmujen hallinta
│   ├── ethics.py              # Proxy → opp_f435a1744f (8006)
│   ├── gold.py                # Proxy → opp_f863531d90 (8005)
│   ├── markets.py             # Proxy → energia (8001), markkinat (8002), ESG (8007)
│   ├── georisk.py             # Proxy → opp_06ecdd1d8e (8010)
│   ├── supply_chain.py        # Proxy → opp_e82d783afe (8003)
│   └── digital_twin.py        # Proxy → IoT Bridge (8008) + DRES (8011–8018)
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
│   ├── conftest.py            # Pytest-fixturet, SQLite in-memory
│   ├── test_auth.py           # Rekisteröinti, JWT, RBAC (6 testiä)
│   ├── test_metrics.py        # Metriikat, validointi (4 testiä)
│   ├── test_vesting.py        # 6 operaattoria, historia (8 testiä)
│   ├── test_proposals.py      # Ehdotukset, äänestys (5 testiä)
│   └── test_webhooks.py       # Webhook CRUD, HMAC (4 testiä)
│
└── src/                       # React-frontend (CRA)
    ├── package.json
    ├── tailwind.config.js
    ├── public/index.html
    └── src/
        ├── App.js             # AuthContext, React Router v6
        ├── index.js / index.css
        ├── components/
        │   ├── Login.js       # Kirjautumislomake
        │   ├── Dashboard.js   # Pääkomponentti, kaikki 8 tabsia (~2 200 riviä)
        │   └── Ecosystem.js   # Solmukortti-grid, kategoriarypittely
        └── services/
            └── api.js         # Axios-instanssi, 401-interceptor
```

---

## Testit

```bash
.venv\Scripts\pytest tests/ -v --tb=short
```

Testit käyttävät SQLite in-memory -kantaa — ei vaadi PostgreSQL:ää tai Redisiä.

---

## Webhook-integraatio

Webhookit lähetetään HTTP POST -pyyntöinä HMAC-SHA256-allekirjoituksella headerissa `X-DAO-Signature`.

```python
import hmac, hashlib

def verify_signature(payload: bytes, signature: str, secret: str) -> bool:
    expected = hmac.new(secret.encode(), payload, hashlib.sha256).hexdigest()
    return hmac.compare_digest(f"sha256={expected}", signature)
```

---

## Tietoturva

- JWT-tokenit allekirjoitetaan HMAC-SHA256-algoritmilla (`JWT_SECRET`)
- Salasanat hashataan bcrypt-algoritmilla
- Webhook-kutsut allekirjoitetaan HMAC-SHA256-allekirjoituksella
- Rate limiting slowapi:lla (estää brute force)
- CORS rajattu `CORS_ORIGINS`-muuttujan perusteella
- Non-root Docker-käyttäjä (`appuser`)
- `.env`-tiedostoa ei commitoida (`.gitignore`)

---

*A curated public edition developed within [Sampo AI OS](https://github.com/sampo-ai-os) — governance hub, dashboard, media, and ecosystem orchestration context.*
