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
Close collapsed AI-managed groups during chrome.runtime.onStartup while leaving expanded, protected, and unrelated groups untouched.

## Instructions

§ 5.1
<direct action on this one target>

## Acceptance criteria

§ 6.1
<observable result for this target>

## Handoff

§ 7.1
<what the next named work unit can rely on>

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
