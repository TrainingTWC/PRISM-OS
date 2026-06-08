# Adapter Matrix

This is now a Convex-native module matrix, not a Google Apps Script adapter plan.

| Area | Current Source | PRISM OS Role | First Step |
|---|---|---|---|
| Stores | Convex `stores` | Govern, validate, normalize assignments | Read-only quality report |
| Employees | Convex `employees` | Govern, reconcile with ZingHR | ZingHR crosswalk |
| LMS | Convex `lmsUploads`, `lmsRecords`, `lmsAggregates` | Monitor, reconcile unmatched employees | LMS quality report |
| Store mappings | Denormalized fields on `stores` | Normalize into `storeAssignments` | Backfill dry-run |
| Equipment | Not first-class yet | Create master registry | Add schema + UI |
| GitHub deploy | GitHub Actions / Pages | Observability | Status panel |
| Convex deploy | Convex dashboard/deploy logs | Observability | Sync/deploy health panel |
| AI providers | Convex actions | Health/cost/rate visibility | AI usage dashboard later |

## No GAS

There is no Google Apps Script adapter in the Prism Intelligence plan.

If old dashboard folders exist elsewhere on the machine, treat them as historical/reference unless the active repo imports them.

