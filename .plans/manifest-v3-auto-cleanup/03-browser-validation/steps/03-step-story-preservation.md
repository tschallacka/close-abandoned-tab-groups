# Step: 03-step-story-preservation

## Ownership

- Goal: `03-browser-validation`
- Work unit: `W11`
- Type: `verification`

## Change target

- File: `N/A`
- Primary symbol or file scope: `US-03 unrelated-group preservation story`
- Subscope: `N/A`

## Objective

§ 4.1
Browser story: collapsed Personal group with example.com survives a real Chrome restart, with direct UI, screenshot, and recovery evidence.

## Instructions

§ 5.1
Execute US-03 only after verifying and consuming `ui-story-runs/evidence/W08/result.json` and `.png`. From a fresh disposable Chrome profile, create a collapsed Personal group containing https://example.com/, reload the extension only for setup, then close and reopen Chrome to trigger onStartup; record the result in ui-story-runs/US-03.md with one screenshot path.

## Acceptance criteria

§ 6.1
Pass only when ui-story-runs/US-03.md references ui-story-runs/evidence/US-03/result.png and records the direct group actions, restart timestamps, measured wait, visible result, and any bugs.md recovery row.

## Handoff

§ 7.1
If extension reload is used during setup, close and reopen the Chrome profile afterward; record any failed run in ui-story-runs/US-03.md and bugs.md before retrying.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
