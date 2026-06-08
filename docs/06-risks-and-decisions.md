# Risks And Decisions

## Corrected Decision

PRISM OS should be Convex-native.

The active Prism Intelligence app is GitHub + Convex, so the control centre should be built inside the existing monorepo and should use Convex as the operational source of truth.

## Risks

### 1. Legacy Architecture Confusion

Some docs and packages still mention Prisma, Supabase, Fastify API fallback, or old database paths.

Mitigation:

- audit actual imports and runtime calls,
- mark legacy-only paths,
- avoid designing PRISM OS around inactive systems.

### 2. ZingHR Sync Can Damage Employee Master

Risk:

- a bad import could overwrite employee stores, departments, managers, or statuses.

Mitigation:

- dry-run first,
- field-level diff,
- manual approval,
- append-only audit log,
- never delete employees from sync,
- deactivate only when explicitly approved.

### 3. Denormalized Store Ownership

Risk:

- AM/HR/trainer data lives directly on store rows, which makes history and conflicts hard.

Mitigation:

- add normalized `storeAssignments`,
- generate denormalized fields during transition.

### 4. Convex Bandwidth

Risk:

- PRISM OS dashboards could accidentally scan large tables.

Mitigation:

- index-first queries,
- aggregate tables for quality reports,
- pagination,
- no `.collect()` on large tables without bounds.

### 5. Role Safety

Risk:

- a master-data console is powerful.

Mitigation:

- editor/admin only,
- capability checks,
- reason-required edits,
- audit log,
- no hard deletes.

## Decisions

1. Build PRISM OS inside `apps/web-app`.
2. Add backend functions under `convex/`.
3. Keep existing Convex tables and IDs.
4. Add new tables additively.
5. Start read-only.
6. Make ZingHR reconciliation the first real integration.
7. Treat old GAS/dashboard projects as non-active unless imported by Prism Intelligence.

