# Step: 08-step-mocked-suite

## Ownership

- Goal: `01-core-lifecycle`
- Work unit: `W16`
- Type: `verification`

## Change target

- File: `N/A`
- Primary symbol or file scope: `Mocked API test suite execution`
- Subscope: `N/A`

## Objective

§ 4.1
Run node --test background.test.js from the repository root; record Node version, exit status, and named passing cases from 08-step-mocked-suite.

## Instructions

§ 5.1
Run node --test background.test.js against the dependency-free mocked Chrome API suite.

## Acceptance criteria

§ 6.1
node --test background.test.js exits zero and reports the named lifecycle cases as passing; the recorded step name and companion are 08-step-mocked-suite and 08-step-mocked-suite-testing.

## Handoff

§ 7.1
The core lifecycle goal has an executable behavioral proof for W12-W14.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
