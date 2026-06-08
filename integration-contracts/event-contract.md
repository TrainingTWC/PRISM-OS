# Event Contract

Version: `0.1-draft`

PRISM OS emits events whenever canonical master data changes.

## Envelope

```json
{
  "id": "event_uuid",
  "type": "store.updated",
  "version": 1,
  "occurredAt": "2026-06-06T00:00:00.000Z",
  "organizationId": "org_uuid",
  "actor": {
    "type": "user",
    "id": "employee_uuid"
  },
  "entity": {
    "type": "store",
    "id": "store_uuid"
  },
  "change": {
    "before": {},
    "after": {}
  },
  "reason": "Updated AM mapping from monthly HR master",
  "trace": {
    "sourceSystem": "prism_os",
    "requestId": "uuid"
  }
}
```

## Event Types

Stores:

- `store.created`
- `store.updated`
- `store.deactivated`
- `store.reactivated`

Employees:

- `employee.created`
- `employee.updated`
- `employee.status_changed`
- `employee.primary_store_changed`
- `employee.manager_changed`

Assignments:

- `store_assignment.created`
- `store_assignment.updated`
- `store_assignment.ended`

Equipment:

- `equipment.created`
- `equipment.updated`
- `equipment.assigned_to_store`
- `equipment.removed_from_store`

Apps:

- `app.integration_enabled`
- `app.integration_disabled`
- `app.sync_failed`
- `app.sync_recovered`

## Delivery Modes

Phase 1:

- Pull-based event log endpoint.

Phase 2:

- Webhooks per app.

Phase 3:

- Queue-based adapter workers with retries and dead-letter records.

