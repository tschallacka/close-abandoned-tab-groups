# Step: 07-step-error-handling

## Ownership

- Goal: `01-core-lifecycle`
- Work unit: `W14`
- Type: `source`

## Change target

- File: `background.js`
- Primary symbol or file scope: `safe cleanup event handling`
- Subscope: `N/A`

## Objective

§ 4.1
Wrap onInstalled/onStartup/onCreated/onUpdated/onRemoved/context-menu and nested async operations with safeListener rejection logging and later-event continuity.

## Instructions

§ 5.1
Define `safeListener(operationName, handler)` as a wrapper that invokes `handler` inside `Promise.resolve().then(handler)`, catches synchronous throws and asynchronous rejections at that one boundary, calls exactly `console.warn(operationName, String(error.message || error))`, resolves afterward, and never rethrows. Nested helpers and `storageQueue` do not independently warn; they propagate their rejection to the owning boundary. Use stable operation names: installed.contextMenus.create, startup.snapshot, startup.group-tabs, startup.close-group, group.created.track, group.updated.track, tab.removed.reconcile, protection.group-get, protection.storage-read, protection.storage-write. Register every top-level listener with one wrapper and ensure queued W13 tasks are awaited by that wrapper, so one rejected nested API produces exactly one warning and the event loop remains available for later events.

## Acceptance criteria

§ 6.1
Each listed synchronous throw or nested API rejection produces exactly one `console.warn(operationName,message)`, no process `unhandledRejection`, the wrapper resolves without rethrowing, and a later invocation of the same listener remains callable.

## Handoff

§ 7.1
W12 can assert the worker's failure behavior.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
