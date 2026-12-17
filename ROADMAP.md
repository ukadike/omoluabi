# Roadmap

Status legend: **Done** · **In Progress** · **Planned** · **Research**

## Scaffolding Status

All directories from the original packet have been scaffolded with documentation, schemas, or plans:

- [Done] Repository scaffold: root documentation, `docs/`, `governance/`, `architecture/`, `research/`
- [Done] `schemas/` and `cards/` — machine-readable JSON Schemas and their human-readable companions
- [Done] `device/` — physical field-observation device plan (Arduino UNO Q 2GB + Nicla Vision + Nano 33 BLE Sense Rev2)
- [Done] `web-engine/` — public-interest editorial intelligence infrastructure plan
- [Done] `api/` — API roadmap and OpenAPI draft
- [Done] `accessibility/` — accessibility workflow documentation
- [Done] `diagrams/` — Mermaid diagram library
- [Done] `examples/` — example governed records
- [Done] `funding/` — SSRC and fellowship application materials
- [Done] `umada-sandbox/` — speculative stress-testing of Omoluabi's schemas
- [Done] `earth-sensors-lab-bridge/` — Earth Sensors Lab integration notes
- [Done] LICENSE adopted: Apache-2.0 for code/schemas, CC-BY-4.0 for documentation — see `LICENSE` and `LICENSE-DOCS.md`
- [Done] Consent/publication-status reconciliation — see `research/design-decisions/ADR-0004-consent-and-publication-status-are-distinct.md`

"Scaffolded" means documentation, schemas, and plans exist — not running code. The device firmware, the web engine, and the API are currently plans and drafts only (the OpenAPI draft marks every response "not yet implemented"); see each directory's README for current status.

## Next

- [In Progress] Web engine prototype — `web-engine/app/` is the first running implementation of any layer: a browser-only human review interface over the governance pipeline, gated in the order of `architecture/governance-pipeline.md`. Local-only (IndexedDB), no backend, no production framework decision, AI assist is a labeled stub. See `web-engine/app/README.md` for exact scope and `web-engine/local-first-plan.md` for what remains open (sync, production storage, encryption-at-rest).
- [Planned] Device firmware and API implementation. Neither exists yet; `device/` and `api/` content remains planning documentation, not code.
- [Planned] Photographic Witness Layer and Cartographic Witness Layer — nine new schemas/cards, two interface design documents, a hardware revision, and a Field Companion workflow document exist (`schemas/photographic-witness.schema.json` onward, `docs/mvp/`, `device/field-companion-workflow.md`), documented and cross-referenced but not implemented. See `docs/research/speculative-instrumentation/` for the research method behind this addition.

## Source

This roadmap synthesizes a public-repository scaffolding packet delivered by Kemi on 2026-06-26 (`CLAUDE_CODE_MASTER_DIRECTIVE.md` and `REPOSITORY_STRUCTURE.md`).

## Neuralese communication modality

- [Done] Controlled browser-based two-agent numerical signal experiment, interpretation controls and human-approved local JSON export (`neuralese/module/`).
- [Done] Experimental machine-signal schema and [architecture contract](architecture/neuralese-modality.md), distinct from the stable media schema.
- [Research] Compatible model adapters, independent evaluation, human accessibility and journalist usability studies.
- [Planned] Device firmware integration, encrypted evidence storage, production editorial intake and audited human-governed release. No external model capture or transmission yet.
