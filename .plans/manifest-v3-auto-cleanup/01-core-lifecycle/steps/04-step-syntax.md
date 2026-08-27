# Step: 04-step-syntax

## Ownership

- Goal: `01-core-lifecycle`
- Work unit: `W04`
- Type: `verification`

## Change target

- File: `N/A`
- Primary symbol or file scope: `Node syntax check for background.js`
- Subscope: `N/A`

## Objective

§ 4.1
Run node --check background.js from repository root and require zero exit status.

## Instructions

§ 5.1
Run node --check background.js from the repository root.

## Acceptance criteria

§ 6.1
node --check background.js exits zero.

## Handoff

§ 7.1
W01-W03 have a syntax-level proof.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
