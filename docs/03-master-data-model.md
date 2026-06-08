# Master Data Model

This is the first realistic PRISM OS master-data model for the Convex-backed Prism Intelligence app. It is intentionally focused on shared platform data, not every app workflow.

## Canonical Entities

### Existing: `companies`

One brand/company/tenant.

Fields:

- `_id`
- `name`
- `slug`
- `logo`
- `domain`
- `settings`
- `isActive`
- `createdAt`
- `updatedAt`

### Existing: `regions`

Operational geography.

Fields:

- `id`
- `companyId`
- `code`
- `name`
- `createdAt`
- `updatedAt`

### Existing: `stores`

Canonical store registry.

Fields:

- `_id`
- `companyId`
- `storeCode`
- `storeName`
- `regionId`
- `city`
- `state`
- `address`
- `latitude`
- `longitude`
- `storeFormat`
- `menuType`
- `priceGroup`
- `isActive`
- `createdAt`
- `updatedAt`

### Existing: `employees`

Canonical employee registry.

Fields:

- `_id`
- `companyId`
- `empId`
- `name`
- `email`
- `phone`
- `department`
- `designation`
- `storeId`
- `managerId`
- `trainerId`
- `employeeStatus`
- `dateOfJoining`
- `relievingDate`
- `isActive`
- `createdAt`
- `updatedAt`

Sensitive fields should be limited. PRISM OS does not need payroll, government IDs, home address, or personal documents unless explicitly required later.

### Proposed: `departments`

Fields:

- `_id`
- `companyId`
- `name`
- `status`

### Proposed: `designations`

Fields:

- `_id`
- `companyId`
- `name`
- `departmentId`
- `status`

### Existing: `roles`

Application and business roles.

Fields:

- `_id`
- `companyId`
- `roleKey`
- `displayName`
- `scope`
- `status`

### Proposed: `employeeRoleAssignments`

Fields:

- `_id`
- `employeeId`
- `roleId`
- `appKey`
- `startsAt`
- `endsAt`
- `status`

### Proposed: `storeAssignments`

Maps stores to responsible employees.

Fields:

- `_id`
- `storeId`
- `employeeId`
- `assignmentType`
- `priority`
- `startsAt`
- `endsAt`
- `status`

Assignment types:

- `store_manager`
- `area_manager`
- `hrbp`
- `regional_hr`
- `hr_head`
- `trainer`
- `regional_trainer`
- `operations_lead`
- `qa_lead`
- `finance_lead`

### Proposed: `equipmentCategories`

Fields:

- `_id`
- `companyId`
- `name`
- `code`
- `status`

Examples:

- espresso_machine
- grinder
- brewer
- refrigerator
- oven
- pos
- router
- water_filter

### Proposed: `equipment`

Fields:

- `_id`
- `companyId`
- `equipmentCode`
- `categoryId`
- `brand`
- `model`
- `serialNumber`
- `purchaseDate`
- `warrantyEndDate`
- `status`

### Proposed: `storeEquipment`

Fields:

- `_id`
- `storeId`
- `equipmentId`
- `installedAt`
- `removedAt`
- `status`

### Proposed: `externalIdentityMap`

The crosswalk table.

Fields:

- `_id`
- `companyId`
- `entityType`
- `canonicalEntityId`
- `externalSystem`
- `externalTable`
- `externalId`
- `externalCode`
- `confidence`
- `isPrimary`
- `firstSeenAt`
- `lastSeenAt`

Examples:

- entityType: `employee`
- canonicalEntityId: Convex `employees._id`
- externalSystem: `zinghr`
- externalId: ZingHR employee code or stable API identifier
- externalCode: `H541`

### Proposed: `sourceSnapshots`

Tracks imported source versions without deleting anything.

Fields:

- `_id`
- `sourceSystem`
- `sourceName`
- `snapshotType`
- `recordCount`
- `checksum`
- `capturedAt`
- `storageRef`

### Proposed: `masterDataAuditLog`

Append-only audit log.

Fields:

- `_id`
- `entityType`
- `entityId`
- `operation`
- `before`
- `after`
- `sourceSystem`
- `actorId`
- `reason`
- `createdAt`

## Important Modeling Decision

Do not store AM, HR, trainer names directly on stores as the source of truth.

Use `storeAssignments`, then keep the existing denormalized `stores.amId`, `stores.hrbp1Id`, `stores.trainer1Id`, etc. in sync during transition.

The existing apps can keep their denormalized fields for now, but PRISM OS should own the typed, date-aware mapping.
