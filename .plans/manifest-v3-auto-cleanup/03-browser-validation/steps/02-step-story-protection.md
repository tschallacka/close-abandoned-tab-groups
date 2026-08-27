# Step: 02-step-story-protection

## Ownership

- Goal: `03-browser-validation`
- Work unit: `W10`
- Type: `verification`

## Change target

- File: `N/A`
- Primary symbol or file scope: `US-02 manual protection story`
- Subscope: `N/A`

## Objective

§ 4.1
Run US-02 with two collapsed same-named Claude groups having distinct canonical URL fingerprints; protect one, restart Chrome, and record screenshot/result/recovery evidence.

## Instructions

§ 5.1
Execute US-02 only after verifying and consuming `ui-story-runs/evidence/W08/result.json` and `.png`. From a fresh disposable Chrome profile, create collapsed group A titled Claude with exactly https://claude.ai/ and https://example.com/; create collapsed group B titled Claude with exactly https://claude.ai/ and https://example.org/; protect group A through the tab context menu; close/reopen Chrome through normal UI; record results in ui-story-runs/US-02.md with screenshot evidence.

## Acceptance criteria

§ 6.1
Pass only when ui-story-runs/US-02.md references ui-story-runs/evidence/US-02/result.png and records the context-menu click, exact canonical fingerprints, startup/restart timestamps, measured wait, visible result, and any bugs.md recovery row.

## Handoff

§ 7.1
The protection behavior has direct browser evidence.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
