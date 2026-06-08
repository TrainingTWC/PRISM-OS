# Current State

The active Prism Intelligence project is:

`C:\Users\Amritanshu\Downloads\prism-1.2-main\prism-1.2-main`

The actual app is not a Google Apps Script system. It is a GitHub + Convex platform.

## Repository Shape

Main platform path:

`prism-platform`

Important areas:

- `apps/web-app`: primary Next.js app, static export for GitHub Pages, also wrapped by Capacitor.
- `apps/admin-panel`: early admin scaffold.
- `apps/api-server`: Fastify API, still present for selected/legacy services.
- `convex`: primary backend and data layer.
- `convex/schema.ts`: authoritative schema.
- `convex/lms.ts`: LMS/ZingHR CSV ingest and analytics pipeline.
- `convex/http.ts`: Convex HTTP routes, OAuth, upload routes.
- `packages/auth`: role and auth helpers.
- `packages/database`: Prisma/Supabase legacy reference, not the master runtime source.

## Deployment Shape

From project docs:

- Frontend deploys through GitHub Pages.
- Backend runs on Convex.
- Convex deployment referenced in docs: `effervescent-gopher-848.convex.cloud`.
- Mobile APK is a Capacitor wrapper around the static web app.

## Core Convex Tables

Master-ish tables already present:

- `companies`
- `regions`
- `stores`
- `employees`
- `employmentStints`
- `roles`
- `contentScope`
- `calendarEvents`
- `brandRegistry`
- `creatorSessions`
- `creatorAuditLog`
- `lmsUploads`
- `lmsRecords`
- `lmsEmployeeStats`
- `lmsAggregates`

Operational tables:

- `programs`
- `submissions`
- `submissionEdits`
- `submissionReviews`
- `followUps`
- `tasks`
- `notifications`
- `fileUploads`
- `knowledge`
- `entityIntelligence`
- `virtualAuditAssignments`
- `virtualAuditValidations`

## ZingHR State

ZingHR appears in two places:

- Root utilities: `zinghr-explorer.html`, `zinghr-proxy.cjs`, `zinghr-test.cjs`, probes.
- Productized LMS ingestion: `convex/lms.ts` and `/lms-completion` page.

The current LMS pipeline:

- accepts CSV or URL ingest,
- stores uploaded CSV in Convex storage,
- creates `lmsUploads`,
- parses module-grain ZingHR records into `lmsRecords`,
- matches employee codes to `employees.empId`,
- resolves stores through `employee.storeId`,
- writes `lmsEmployeeStats` and `lmsAggregates`.

## Current Gaps PRISM OS Should Solve

1. Store master fields are denormalized with AM/HR/trainer IDs and names directly on `stores`.
2. Employee records exist but need stronger ZingHR crosswalk and sync lifecycle.
3. Equipment master is not a first-class table yet.
4. Data-quality checks are not centralized.
5. Admin-control features are scattered across admin pages, creator shell, billing pages, content scope, employees, stores, LMS upload.
6. Existing docs disagree in places about legacy API/Supabase vs Convex-first architecture.

## Practical Conclusion

PRISM OS should be built as a Convex-native control-centre surface for the existing Prism Intelligence monorepo.

Do not design around Google Apps Script. Do not make a separate unrelated master database unless Convex limits force it later.

