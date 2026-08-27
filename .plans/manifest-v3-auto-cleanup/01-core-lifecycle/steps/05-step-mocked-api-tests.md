# Step: 05-step-mocked-api-tests

## Ownership

- Goal: `01-core-lifecycle`
- Work unit: `W12`
- Type: `test`

## Change target

- File: `background.test.js`
- Primary symbol or file scope: `ChromeApiCleanupTest`
- Subscope: `N/A`

## Objective

§ 4.1
Mock every registered event and Chrome API with fake timers and process unhandledRejection capture; cover startup, lifecycle, protection, schema recovery, exact removals, retries, and warnings.

## Instructions

§ 5.1
Create deterministic fixtures where every group tab has a valid URL; mock URL canonicalization, tabGroupByTabId mappings, all event payload shapes, fake timers, storage schemas, and process unhandledRejection capture.

## Acceptance criteria

§ 6.1
The harness invokes every captured startup, group-created, group-updated, tab-removed, installed, and context-menu handler and asserts exact tab IDs removed, schema-versioned persistence, canonical fingerprints, retry count, and warning calls.

## Handoff

§ 7.1
W01-W03 and W13-W14 have executable behavioral proof.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
