# Step: 03-step-lifecycle

## Ownership

- Goal: `01-core-lifecycle`
- Work unit: `W03`
- Type: `source`

## Change target

- File: `background.js`
- Primary symbol or file scope: `cleanEmptyTrackedGroups()`
- Subscope: `N/A`

## Objective

§ 4.1
Capture startupGroupIds once from the successful startup snapshot; track onCreated/onUpdated transitions; onRemoved post-querys the removed group and purges exactly its record only when empty, retaining state on query failure.

## Instructions

§ 5.1
In background.js, after successful startup set immutable `startupGroupIds` once from the snapshot and seed `tabGroupByTabId`. `groups.onCreated` records a new group only when its ID is not in `startupGroupIds`, has an eligible title, and a tab query yields a valid fingerprint; the record is `{title,fingerprint,createdAt}`. `groups.onUpdated` re-queries tabs and replaces that record when the group remains eligible, or removes only that ID when it becomes ineligible. `tabs.onUpdated` always updates `tabGroupByTabId` for `groupId >= 0` and then performs the same eligible-group track transition when the group is not in `startupGroupIds`; this covers an empty group populated without a group update. Duplicate events are idempotent: same ID/title/fingerprint retains its original `createdAt`, while changed data replaces the record. `tabs.onRemoved` receives only `tabId/windowId/isWindowClosing`, looks up the last group ID, post-removal queries that group's tabs, and purges exactly its tracked record only when empty; missing mapping is a logged no-op and query failure retains state. All transitions are serialized through W13's queue, and a removed/recreated ID is treated as a new transition.

## Acceptance criteria

§ 6.1
The final-tab decision never assumes onRemoved has groupId; tests observe startup exclusion, created/update/tab-update record values, empty-then-populated tracking, duplicate-event idempotence, ineligible removal, maintained mapping, and exact purge/no-op/retention behavior for mapped, missing, and rejected cases.

## Handoff

§ 7.1
Later browser checks can rely on lifecycle bookkeeping not broadening cleanup scope.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
