# Node And DRES Integration Map

This document shows how selected DAO Hub capabilities connect to downstream
nodes and DRES services without publishing the full subsystem implementations.

The purpose is to demonstrate ecosystem breadth, orchestration design, and hub
integration patterns while keeping the most commercially distinctive internals
private.

## Integration Pattern

Most integrations follow the same public-safe pattern:

1. DAO Hub exposes a hub-owned route under `/api/v1/...`
2. the hub authenticates internally when needed
3. the hub normalizes or forwards a selected downstream response
4. the dashboard renders the result as part of one governance-facing workflow

This means the public repo can show how the hub coordinates the ecosystem
without shipping every downstream engine.

---

## Selected Node Connections

### Ethics Engine

- hub route: `/api/v1/ethics/evaluations`
- hub route: `/api/v1/ethics/audit`
- hub route: `/api/v1/ethics/consensus/history`
- integration role: governance ethics review, audit visibility, consensus context
- auth pattern: hub acquires and caches a bearer token before proxying protected endpoints
- public-safe takeaway: DAO Hub presents ethics reasoning and consensus outcomes as governance inputs, not as an isolated AI system

### Supply Chain Audit Ledger

- hub route: `/api/v1/supply-chain/products`
- hub route: `/api/v1/supply-chain/blockchain/status`
- integration role: supply-chain visibility and integrity context inside the governance dashboard
- auth pattern: authenticated proxy from hub to downstream node
- public-safe takeaway: the hub can surface product and ledger status without exposing the node's full implementation

### Markets Layer

The DAO Hub aggregates multiple market-facing nodes through one router.

- hub route: `/api/v1/markets/energy/latest`
- hub route: `/api/v1/markets/energy/history`
- hub route: `/api/v1/markets/energy/optimize`
- hub route: `/api/v1/markets/instruments`
- hub route: `/api/v1/markets/esg/dashboard`
- hub route: `/api/v1/markets/esg/compliance`
- integration role: unify energy, emerging markets, and ESG signals into one dashboard surface
- auth pattern: mixed; some endpoints are public downstream reads, some require cached downstream auth
- public-safe takeaway: orchestration value lives partly in aggregation and presentation, not only in raw node logic

### Digital Twin IoT Bridge

- hub route: `/api/v1/digital-twin/twins`
- hub route: `/api/v1/digital-twin/anomalies`
- hub route: `/api/v1/digital-twin/dashboard`
- hub route: `/api/v1/digital-twin/semantic/concepts`
- integration role: expose live twin state, anomalies, telemetry context, and semantic model references inside the hub
- auth pattern: hub authenticates to the Digital Twin bridge and proxies selected state
- public-safe takeaway: the hub turns industrial digital twin data into a governance-facing monitoring surface

---

## Selected DRES Connections

### Geothermal Status

- hub route: `/api/v1/digital-twin/dres/geothermal`
- downstream role: PID controller state, output, temperature, pressure
- auth pattern: unauthenticated service read via hub
- public-safe takeaway: DRES can be shown as an operational data source without revealing controller internals

### Predictive Energy Analytics

- hub route: `/api/v1/digital-twin/dres/predictions`
- downstream role: forecasts and risk assessments
- auth pattern: unauthenticated service read via hub
- public-safe takeaway: publish the existence and output shape of the prediction layer, not the model internals

### Optimization Surface

- hub route: `/api/v1/digital-twin/dres/optimize`
- downstream role: optimization plan summary for the microgrid
- auth pattern: unauthenticated service read via hub
- public-safe takeaway: it is safe to show that optimization exists and what kind of output it returns; the optimization engine itself can stay private

### Device And Environment Context

- hub route: `/api/v1/digital-twin/dres/devices`
- hub route: `/api/v1/digital-twin/dres/environment`
- hub route: `/api/v1/digital-twin/dres/orchestration`
- downstream role: device inventory, environmental context, orchestration status
- public-safe takeaway: infrastructure observability can be showcased separately from the deeper operational logic

---

## Safe Publication Rule

Safe to publish:

- hub route names
- integration responsibilities
- authentication pattern at a high level
- sanitized payload shapes
- screenshots and UI-level evidence of the integration

Keep private:

- full downstream node source trees
- engine internals, optimization logic, signal-generation logic, and chaincode
- production topology details beyond what the hub needs to explain
- credentials, secrets, or environment-specific deployment assumptions