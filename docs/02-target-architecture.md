# Target Architecture

PRISM OS should become a first-class control centre inside Prism Intelligence.

Recommended placement:

`prism-platform/apps/web-app/src/app/os`

Recommended backend:

`prism-platform/convex/os*.ts` plus additions to `convex/schema.ts`

## Target Shape

```mermaid
flowchart LR
  subgraph UI["Prism Intelligence UI"]
    APP["Existing app modules"]
    OSUI["/os\nPRISM OS Control Centre"]
    CREATOR["Creator shell"]
    ADMIN["Admin pages"]
  end

  subgraph CX["Convex Backend"]
    SCHEMA["schema.ts"]
    STORES["stores"]
    EMPS["employees"]
    LMS["lmsUploads/lmsRecords/lmsAggregates"]
    PROGRAMS["programs/submissions/followUps/tasks"]
    OSAPI["os.ts / masterData.ts / dataQuality.ts"]
    AUDIT["masterDataAuditLog"]
    EQUIP["equipment / storeEquipment"]
    XWALK["externalIdentityMap"]
  end

  subgraph EXT["External Systems"]
    ZING["ZingHR API / CSV"]
    GH["GitHub Actions / Pages"]
    AI["AI providers"]
  end

  OSUI --> OSAPI
  APP --> SCHEMA
  CREATOR --> SCHEMA
  ADMIN --> SCHEMA

  OSAPI --> STORES
  OSAPI --> EMPS
  OSAPI --> LMS
  OSAPI --> EQUIP
  OSAPI --> XWALK
  OSAPI --> AUDIT
  OSAPI --> PROGRAMS

  ZING --> LMS
  GH --> APP
  AI --> PROGRAMS
```

## PRISM OS Components

### 1. Master Data Console

Screens:

- Stores
- Employees
- Departments/designations
- Store assignments
- Equipment
- Regions
- ZingHR sync
- Data quality
- Change history

### 2. External Identity Map

Convex table to map external IDs to Prism entities.

Examples:

- ZingHR employee code -> `employees._id`
- ZingHR reporting manager code -> `employees._id`
- future POS/store code -> `stores._id`
- future equipment serial -> `equipment._id`

### 3. Store Assignment Model

The current `stores` table stores AM/HR/trainer fields denormalized. Keep those fields for compatibility, but introduce a normalized assignment table.

Assignment types:

- area_manager
- store_manager
- hrbp
- regional_hr
- hr_head
- trainer
- regional_trainer
- qa_owner
- finance_owner
- operations_owner

### 4. Equipment Master

New tables:

- `equipmentCategories`
- `equipment`
- `storeEquipment`
- `equipmentServiceEvents`

Use cases:

- equipment breakdown ticketing/escalation,
- audit question evidence tied to equipment,
- store readiness,
- recurring failure analytics.

### 5. Data Quality Engine

Convex queries/actions that detect:

- duplicate employee codes,
- duplicate store codes,
- inactive employees assigned to active stores,
- stores with no AM,
- stores with no HRBP/trainer,
- LMS rows unmatched to employee master,
- employees with missing store assignment,
- equipment assigned to closed stores.

### 6. ZingHR Sync Control

The existing `zinghr-explorer.html` is useful as an exploration tool, but PRISM OS needs a governed flow:

- configure ZingHR credentials in Convex env,
- fetch sample in dry-run,
- show field mapping,
- reconcile employees,
- preview inserts/updates,
- apply only after confirmation,
- log every change.

## Important Decision

Use Convex as the master runtime store because Prism Intelligence is already Convex-first.

SQL can remain useful for exports or offline analysis, but it should not become the default PRISM OS source of truth unless the team deliberately decides to split architecture.

