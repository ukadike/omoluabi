# Web Engine

## Web Engine Principle

The web engine is not a CMS. It is public-interest editorial intelligence infrastructure.

## Why does this exist?

To give the governance loop (Observation → Consent → Source → Risk → Accessibility → Human Review → Publication Status → Archive → API-ready record) a usable interface for humans who review, correct, and publish observations.

## Who benefits?

Journalists, community archivists, researchers, educators, accessibility practitioners, and the human reviewers required by `governance/governance-pipeline.md`.

## What problem does it solve?

Observation packages arrive from the device or from manual entry as structured JSON. Someone has to be able to read, review, correct, and decide on publication status for those records without writing code.

## What is governed here?

The web engine never bypasses the governance pipeline. It surfaces consent, source, risk, and accessibility fields for human review; it does not decide publication status on its own.

## Status: prototype and production backend scaffold

- `app/` is the running browser prototype: ten review screens, local IndexedDB, and no server sync. See `app/README.md`.
- `backend/` is the first production-oriented application scaffold: Next.js, Supabase Auth/Postgres/RLS, persistent investigations, source and claim evidence, expiring intake, and human publication gates enforced in PostgreSQL. It is open for review, but needs an owner-configured Supabase and Vercel project before it can run as a hosted service. See `backend/README.md`.
- `backend-ui/` is a mobile-friendly static workspace served by the existing GitHub Pages site. It connects to Supabase Auth and PostgreSQL directly, using the public anon key with the migration's row-level security policies. The interface covers investigations, sources, claims, evidence, governance checks, temporary intake, and human promotion.
- `backend/` is the server-rendered Next.js implementation and can be deployed separately on Vercel. It is not required for the `.github.io` workspace page.
- GitHub Pages serves the interface; Supabase provides the persistent database and identity service. A Supabase project, applied migration, invited publisher, allowed redirect URL, and one-time browser connection are required before a team can sign in.
- The publication status inside the backend is an editorial state. The first release does not render public articles or provide public article distribution.
- AI assistance, private file uploads, team/workspace separation, and conflict-safe offline sync remain future work. No model makes claims or publication decisions.

## Directory Index

- `architecture.md` — chosen MVP architecture and governed workflow
- `screens.md` — first screens list, implemented by the prototype
- `local-first-plan.md` — local-first prototype decisions; production sync design remains open
- `p5-ml5-prototype-plan.md` — p5.js/ml5.js prototyping boundaries
- `app/` — browser prototype and local IndexedDB store
- `backend/` — deployable Next.js app scaffold, Supabase migration, and setup instructions

## Source

Synthesizes `09_web_engine/WEB_ENGINE_MVP.md` and the Web Engine Principle from `01_directives/CLAUDE_CODE_MASTER_DIRECTIVE.md`.

## Experimental Neuralese communication mode

[Neuralese laboratory](../neuralese/module/) is a standalone, local browser prototype for learned numerical signal capture, controlled interpretation and reviewed JSON export. [Architecture](../architecture/neuralese-modality.md) and [schema](../schemas/machine-signal.schema.json) define the boundary. Production evidence intake and release are planned and must use the existing consent and human publication gates; the laboratory is not connected to Supabase.
