# Goal: Implement MV3 group lifecycle cleanup

## Current state and prior-goal handoffs

§ 2.1
The current repository contains the initial Manifest V3 scaffold and the preceding plan work units. This goal owns the named files and receives only the handoffs stated in its dependencies.

## Outcome and definition of done

§ 3.1
The service worker detects AI-managed groups using exact documented boundaries, waits for a bounded coherent startup snapshot, cleans only collapsed abandoned AI groups, serializes and validates state, handles rejected APIs, and preserves non-AI/manual groups unless the user explicitly protects an AI-looking manual group.

## Why this goal is needed

§ 4.1
This goal isolates one independently demonstrable outcome required for the extension to be useful and verifiable.

## Scope

§ 5.1
Included: exact detection boundaries, bounded startup readiness, collapsed abandoned-group cleanup, final-tab lifecycle reconciliation, schema validation, serialized storage, rejection handling, mocked API tests, and syntax verification. Excluded: automatic provenance detection for manually created AI-looking groups; those require explicit protection.

## Affected files, systems, data, and interfaces

§ 6.1
The affected files and symbols are exactly those listed by this goal's work-unit roster.

## Dependencies and handoffs

§ 7.1
Dependencies are recorded in the work-unit inventory. Completed units hand off their verified observable behavior to downstream units.

## Implementation approach, risks, and edge cases

§ 8.1
Follow the concrete instructions in each atomic step. Preserve the Manifest V3 service-worker constraint and verify user-visible behavior in Chrome.

## Owned work units

§ 9.1
`W01` — Close collapsed AI-managed groups during chrome.runtime.onStartup while leaving expanded, protected, and unrelated groups untouched.

§ 9.2
`W02` — Classify a group as AI-managed from its title or tab URL using the documented conservative detector.

§ 9.3
`W03` — Reconcile tracked group IDs after tab removal without deleting unrelated groups or inventing cleanup for unknown groups.

§ 9.4
`W04` — Verify the service-worker source parses as JavaScript.

§ 9.5
`W12` — Mock chrome APIs to test startup selection, protected/non-AI preservation, mixed-group safety, and rejected API calls.

§ 9.6
`W13` — Serialize storage reads and writes so concurrent service-worker events cannot lose tracked or protected state.

§ 9.7
`W14` — Catch and record recoverable Chrome API failures so rejected event work does not become an unhandled service-worker error.

§ 9.8
`W16` — Run background.test.js and require all mocked Chrome API contract tests to pass.

## Testing requirement

| Test required | Rationale |
|---|---|
| yes | The service worker has executable JavaScript behavior; syntax verification is required. |

## Goal-size exception
