# DAO Hub Showcase Components

This directory is the public-safe node showcase layer for DAO Hub.

Its purpose is to demonstrate that the hub coordinates a genuinely large
ecosystem without publishing every downstream node as a full source release.

## What Belongs Here

Each showcase component should be a narrow, reviewable slice such as:

- redacted API contract examples
- request and response schemas
- sanitized UI fragments or component snapshots
- capability cards and architecture notes
- sample payloads with placeholder or demo-only data
- screenshots tied to a specific node capability

## What Does Not Belong Here

- full standalone node applications
- proprietary strategy engines
- advanced optimization or prediction internals
- quantum-safe cryptographic implementation details
- full deployment topology or internal orchestration code

## Suggested Node Showcase Set

### Ethics Engine
- evaluation response shape
- reasoning fields and verdict model
- screenshot or UI card showing ethics review output

### Supply Chain
- geopolitical event schema
- route disruption payload example
- screenshot or map-layer card

### Digital Twin IoT Bridge
- telemetry record schema
- anomaly summary example
- screenshot of twin or anomaly panel

### Emerging Markets
- portfolio or risk summary response shape
- dashboard card example

### Renewable Energy
- market summary or dispatch payload example
- screenshot or metrics card

### Mining ESG
- ESG scorecard example
- reporting card or metrics snapshot

### Geopolitical Risk
- event feed schema
- risk-level card example

## Current Public-Safe Artifacts

- `NODE_AND_DRES_INTEGRATION_MAP.md` describes how selected nodes and DRES services connect to DAO Hub through hub-owned routes
- `integration-manifest.json` provides a compact machine-readable manifest of selected integration surfaces, auth patterns, and safe-to-publish artifact types

## Publication Rule

If a showcase artifact helps a reviewer understand the ecosystem without making
it easy to reconstruct the full subsystem, it is a good candidate for this
directory.

If the artifact materially exposes the engine, strategy, or moat of the node,
it should remain private or be released later as its own curated repository.