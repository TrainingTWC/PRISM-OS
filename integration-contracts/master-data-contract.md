# Master Data Contract

Version: `0.2-convex-draft`

This contract describes the PRISM OS shape inside the existing Prism Intelligence Convex app.

There is no Google Apps Script projection layer in this plan.

## Convex Functions

Recommended backend file:

`convex/os.ts`

Recommended supporting files:

- `convex/masterData.ts`
- `convex/dataQuality.ts`
- `convex/zinghrSync.ts`
- `convex/equipment.ts`

## Read Models

### `os.overview`

Purpose:

Return high-level master-data health.

Shape:

```ts
{
  companyId: Id<"companies">;
  totals: {
    stores: number;
    activeStores: number;
    employees: number;
    activeEmployees: number;
    lmsUploads: number;
    equipment: number;
  };
  dataQuality: {
    duplicateStoreCodes: number;
    duplicateEmployeeCodes: number;
    storesMissingAm: number;
    storesMissingTrainer: number;
    employeesMissingStore: number;
    lmsUnmatchedEmployees: number;
  };
  sync: {
    lastLmsUploadAt?: number;
    lastZingHrSyncAt?: number;
    failedSyncRuns: number;
  };
}
```

### `os.storeMaster`

Purpose:

Return store registry with assignment status.

Shape:

```ts
{
  stores: Array<{
    _id: Id<"stores">;
    storeCode?: string;
    storeName: string;
    city: string;
    regionId?: Id<"regions">;
    isActive: boolean;
    denormalizedAssignments: {
      amId?: string;
      amName?: string;
      hrbp1Id?: string;
      hrbp1Name?: string;
      trainer1Id?: string;
      trainer1Name?: string;
    };
    assignmentHealth: {
      hasAm: boolean;
      hasHr: boolean;
      hasTrainer: boolean;
      hasConflict: boolean;
    };
  }>;
}
```

### `os.employeeMaster`

Purpose:

Return employees with ZingHR/LMS match context.

Shape:

```ts
{
  employees: Array<{
    _id: Id<"employees">;
    empId: string;
    name: string;
    email: string;
    department?: string;
    designation?: string;
    storeId?: Id<"stores">;
    managerId?: Id<"employees">;
    trainerId?: Id<"employees">;
    isActive: boolean;
    zinghr?: {
      externalId?: string;
      lastSeenAt?: number;
      matchConfidence?: number;
      changedFields?: string[];
    };
  }>;
}
```

### `dataQuality.report`

Purpose:

Return grouped issues for the PRISM OS dashboard.

Issue kinds:

- `duplicate_store_code`
- `duplicate_employee_code`
- `store_missing_am`
- `store_missing_hr`
- `store_missing_trainer`
- `employee_missing_store`
- `inactive_employee_assigned`
- `lms_unmatched_employee`
- `zinghr_changed_employee_field`

## Write Models

Writes should come later than read-only PRISM OS.

Required write constraints:

- Only `editor` / privileged admin.
- No hard delete.
- Reason required.
- Append `masterDataAuditLog`.
- Return before/after diff.

### `masterData.applyEmployeePatch`

```ts
{
  employeeId: Id<"employees">;
  patch: {
    name?: string;
    email?: string;
    department?: string;
    designation?: string;
    storeId?: Id<"stores">;
    managerId?: Id<"employees">;
    trainerId?: Id<"employees">;
    isActive?: boolean;
  };
  reason: string;
  actorEmployeeId: Id<"employees">;
}
```

### `masterData.applyStorePatch`

```ts
{
  storeId: Id<"stores">;
  patch: {
    storeName?: string;
    storeCode?: string;
    city?: string;
    state?: string;
    regionId?: Id<"regions">;
    latitude?: number;
    longitude?: number;
    isActive?: boolean;
  };
  reason: string;
  actorEmployeeId: Id<"employees">;
}
```

