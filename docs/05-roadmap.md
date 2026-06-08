# Roadmap

## Phase 0: Correct The Architecture Baseline

Duration: 1-2 days

Tasks:

- Remove Google Apps Script assumptions from planning.
- Treat Convex as the Prism Intelligence source of truth.
- Confirm which of the four sibling projects are actually active versus old/reference.
- Identify legacy Supabase/Fastify paths still used in production.
- Confirm current GitHub repo and deploy workflow.

Exit:

- One clean architecture note: GitHub Pages + Convex + Capacitor + selected Fastify support.

## Phase 1: PRISM OS Read-Only Control Centre

Duration: 1 week

Build inside:

`prism-platform/apps/web-app/src/app/os`

Backend:

`convex/os.ts`

Screens:

- overview,
- stores,
- employees,
- ZingHR/LMS quality,
- mappings,
- module health.

Exit:

- `/os` shows current Convex master data without writing anything.

## Phase 2: Data Quality And Reconciliation

Duration: 1 week

Add:

- duplicate store-code report,
- duplicate employee-code report,
- missing AM/HR/trainer report,
- inactive employee assignment report,
- ZingHR unmatched rows report,
- LMS unmatched rows report.

Exit:

- Admin can see exactly where master data is dirty.

## Phase 3: Add Canonical Control Tables

Duration: 1 week

Add Convex tables:

- `externalIdentityMap`
- `storeAssignments`
- `masterDataAuditLog`
- `syncRuns`
- `syncRunItems`

Exit:

- PRISM OS can track external identities and mapping history without changing existing modules.

## Phase 4: ZingHR Employee Sync MVP

Duration: 1-2 weeks

Build governed sync:

- dry-run fetch/import,
- field mapping preview,
- employee match by empId,
- changed-field diff,
- selected apply,
- audit log.

Exit:

- ZingHR can update employee master safely, with review.

## Phase 5: Store Assignment Normalization

Duration: 1-2 weeks

Actions:

- introduce normalized assignments,
- backfill from existing store AM/HR/trainer fields,
- generate denormalized fields for compatibility,
- migrate UI reads gradually.

Exit:

- store-person mappings are date-aware and auditable.

## Phase 6: Equipment Master

Duration: 1-2 weeks

Add:

- equipment categories,
- equipment registry,
- store equipment mapping,
- service events,
- follow-up/task linking.

Exit:

- audits and follow-ups can reference equipment.

## Phase 7: PRISM OS Write Controls

Duration: 1 week

Add:

- role-gated editing,
- reason-required changes,
- before/after diff,
- audit log,
- no-delete guardrails.

Exit:

- PRISM OS becomes the official place to manage master data.

## Phase 8: Observability

Duration: 1 week

Add:

- GitHub deployment status,
- Convex sync/deploy health,
- bandwidth hotspots,
- failed actions,
- stale data warnings.

Exit:

- PRISM OS is a real operating console, not just a CRUD admin page.

## Realistic Timeline

Useful read-only OS: 2 weeks.

Safe ZingHR-driven master-data management: 4-6 weeks.

Full PRISM OS with equipment, audit log, sync health, and write controls: 8-10 weeks.

