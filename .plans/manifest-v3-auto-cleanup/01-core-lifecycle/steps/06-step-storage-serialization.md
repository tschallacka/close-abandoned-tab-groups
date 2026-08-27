# Step: 06-step-storage-serialization

## Ownership

- Goal: `01-core-lifecycle`
- Work unit: `W13`
- Type: `source`

## Change target

- File: `background.js`
- Primary symbol or file scope: `serialized storage operations`
- Subscope: `N/A`

## Objective

§ 4.1
Serialize every protected/tracked read-modify-write and cross-window reconciliation through a promise-tail queue; validate schema and replace malformed values safely.

## Instructions

§ 5.1
In background.js, define storage schemas: `protectedGroupNames` is `{version:1,records:[{title,fingerprint,protectedAt}]}` and `trackedGroups` is `{version:1,groups:{[groupId]:{title,fingerprint,createdAt}}}`. Implement one promise-tail `storageQueue.enqueue(label, operation)` and route every protect, track, cleanup purge, startup baseline, and reconciliation read-modify-write through it. On every `tabs.onRemoved` and `groups.onUpdated` event, enqueue cross-window reconciliation: read the current validated `trackedGroups`, query affected group tabs, merge valid records for unaffected IDs, replace the affected ID with its current record or delete it only when confirmed empty/ineligible, then write one validated state. Validate exact object/array/string/number shapes on read; the queue never logs task failures, instead rejects to the owning safeListener, which is the sole warning owner; the tail remains usable for later events and the last valid persisted state remains intact.

## Acceptance criteria

§ 6.1
Overlapping track, protect, cleanup, restart, and cross-window reconciliation operations retain every valid update in event order; malformed or legacy values are replaced with safe empty schema-versioned state, a rejected task emits no queue-level warning and is reported once by its owning safeListener, the queue remains usable, and no failure causes broad cleanup.

## Handoff

§ 7.1
W14 and W12 can rely on race-safe persistence.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
