# Step: 01-step-story-cleanup

## Ownership

- Goal: `03-browser-validation`
- Work unit: `W09`
- Type: `verification`

## Change target

- File: `N/A`
- Primary symbol or file scope: `US-01 startup cleanup story`
- Subscope: `N/A`

## Objective

§ 4.1
Browser story: exact Claude/URL fixtures, real Chrome restart, collapsed AI group gone, expanded AI group retained, screenshot and recovery evidence recorded.

## Instructions

§ 5.1
Execute US-01 only after verifying and consuming `ui-story-runs/evidence/W08/result.json` and `.png`. From a fresh disposable Chrome profile, create exact fixture tabs https://claude.ai/ and https://example.com/, group them under Claude, create a second expanded Claude group with https://claude.ai/, restart Chrome through the profile UI, then record the result in ui-story-runs/US-01.md with one screenshot path.

## Acceptance criteria

§ 6.1
Pass only when ui-story-runs/US-01.md references ui-story-runs/evidence/US-01/result.png and records the direct UI action log, exact fixture data, startup/restart timestamps, measured readiness wait, visible result, and any bugs.md recovery row.

## Handoff

§ 7.1
The cleanup behavior has direct browser evidence.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
