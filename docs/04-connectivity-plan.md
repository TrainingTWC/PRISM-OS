# Connectivity Plan

This plan assumes Prism Intelligence is a GitHub Pages + Convex app.

## Goal

Improve connectivity by centralizing master-data management inside the current Convex-backed platform.

No Google Apps Script layer is required.

## What Needs To Connect

Internal modules:

- employees
- stores
- LMS completion
- dashboards
- audits/checklists
- virtual audits
- follow-ups/CAPA
- tasks
- calendar
- billing / creator console
- mobile shell

External systems:

- ZingHR employee/LMS data
- GitHub Actions deployment status
- AI providers
- future POS / equipment / ticketing integrations

## Phase 1: Stabilize The Convex Source Of Truth

Actions:

- Confirm `convex/schema.ts` is the only source used for master data.
- Identify any remaining fallback paths that still read legacy Prisma/Supabase for stores/employees.
- Document which UI pages still use Fastify API routes instead of Convex.
- Decide whether those routes stay, migrate, or become read-only.

## Phase 2: Add PRISM OS Tables

Add Convex tables:

- `externalIdentityMap`
- `storeAssignments`
- `equipmentCategories`
- `equipment`
- `storeEquipment`
- `masterDataAuditLog`
- `syncRuns`
- `syncRunItems`

These are additive. Do not remove existing fields.

## Phase 3: Build Read-Only PRISM OS Dashboard

First version should not write anything.

Screens:

- master overview,
- stores health,
- employee master quality,
- ZingHR match quality,
- LMS upload quality,
- missing mappings,
- inactive/duplicate records,
- equipment placeholder.

## Phase 4: ZingHR Reconciliation

Current LMS pipeline already matches ZingHR rows to employee master by `empCode`.

Next:

- promote that matching logic into a reusable master-data reconciliation service,
- show unmatched ZingHR employees,
- show changed designation/department/store/manager fields,
- allow dry-run import,
- write selected updates to `employees` only after review.

## Phase 5: Normalize Store-People Mapping

Keep current denormalized fields on `stores` for compatibility:

- `amId`, `amName`
- `hrbp1Id`, `hrbp1Name`
- trainer fields

Add normalized `storeAssignments`.

Then generate denormalized fields from assignments until older UI is migrated.

## Phase 6: Equipment Master

Add equipment tables and UI.

Connect equipment to:

- stores,
- audit questions,
- follow-ups,
- tasks,
- AI insights.

## Phase 7: Controlled Writes

Once read-only quality reports are trusted:

- allow authorized admin/editor users to update store and employee master data from `/os`,
- require reason for sensitive edits,
- append to `masterDataAuditLog`,
- show before/after diff,
- block delete operations.

## Phase 8: Module Health

PRISM OS should show:

- Convex deployment status,
- last GitHub Pages build/deploy,
- last ZingHR sync,
- last LMS upload,
- failed Convex actions,
- high bandwidth functions,
- stale data modules.

