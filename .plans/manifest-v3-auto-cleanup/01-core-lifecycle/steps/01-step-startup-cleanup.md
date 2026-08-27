# Step: 01-step-startup-cleanup

## Ownership

- Goal: `01-core-lifecycle`
- Work unit: `W01`
- Type: `source`

## Change target

- File: `background.js`
- Primary symbol or file scope: `cleanCollapsedStartupGroups()`
- Subscope: `N/A`

## Objective

§ 4.1
Implement snapshotWithRetry: attempt at 0 ms, retry after 250 ms at most twice, await all group/tab queries into one immutable snapshot, and closeGroup querying/removing only target IDs with no same-pass retry after failure.

## Instructions

§ 5.1
In background.js, implement `snapshotWithRetry()` as a state machine. Attempt 1 starts immediately; after an attempt settles as rejected or unstable, wait exactly 250 ms, then start the next attempt. Thus 250 ms is a post-settlement delay, not an absolute timestamp. Each attempt queries `tabGroups.query({})`, starts `tabs.query({groupId})` for every returned group concurrently, awaits `Promise.allSettled`, then queries groups again. The success value is `{status:"success", snapshot:Object.freeze({groups:Object.freeze([...]), tabsByGroup:Object.freeze({...})})}` only when every tab query fulfilled and the second group list has identical ordered `{id,collapsed,title}` values; otherwise discard the attempt. On success schedule no further delay and return immediately. After attempt three return `{status:"failed", reason:"unstable-or-rejected"}` without a baseline. Before each `tabs.remove`, enqueue a removal-time guard that re-queries the current group and its tabs, recomputes eligibility, and reads current protection records; remove only if it is still collapsed, eligible, and unprotected, otherwise skip. Any guard rejection skips removal and is logged once. `onStartup` awaits this result inside the `safeListener("startup.snapshot", ...)` boundary, logs one warning on rejected APIs, and does not call cleanup when status is failed.

## Acceptance criteria

§ 6.1
Fake timers observe no retry timer before settlement and exactly one 250 ms delay after each failed/unstable settlement; a stable success returns exactly one complete immutable settled snapshot and stops immediately; instability or rejection on attempt three returns the specified failed result, stores no baseline, removes zero tabs, and the startup boundary emits one warning with no unhandled rejection.

## Handoff

§ 7.1
W09 and W11 can rely on explicit readiness, retry, collapsed/protected/non-AI, and mixed-group branches.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
