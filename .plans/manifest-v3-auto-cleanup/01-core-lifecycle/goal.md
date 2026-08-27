# Goal: Implement MV3 group lifecycle cleanup

## Current state and prior-goal handoffs

§ 2.1
<confirmed facts and prerequisite handoffs>

## Outcome and definition of done

§ 3.1
The service worker detects AI-managed groups, cleans collapsed groups present at browser startup, tracks lifecycle changes, and never cleans protected or non-AI groups.

## Why this goal is needed

§ 4.1
<how this goal contributes to the initiative>

## Scope

§ 5.1
<included and explicitly excluded behavior>

## Affected files, systems, data, and interfaces

§ 6.1
<concrete affected areas>

## Dependencies and handoffs

§ 7.1
<prerequisites and precise downstream handoffs>

## Implementation approach, risks, and edge cases

§ 8.1
<approach, risks, and edge cases>

## Owned work units

§ 9.1
`W01` — Close collapsed AI-managed groups during chrome.runtime.onStartup while leaving expanded, protected, and unrelated groups untouched.

§ 9.2
`W02` — Classify a group as AI-managed from its title or tab URL using the documented conservative detector.

§ 9.3
`W03` — Reconcile tracked group IDs after tab removal without deleting unrelated groups or inventing cleanup for unknown groups.

§ 9.4
`W04` — Verify the service-worker source parses as JavaScript.

## Testing requirement

| Test required | Rationale |
|---|---|
| yes | The service worker has executable JavaScript behavior; syntax verification is required. |

## Goal-size exception
