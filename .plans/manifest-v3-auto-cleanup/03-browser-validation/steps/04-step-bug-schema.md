# Step: 04-step-bug-schema

## Ownership

- Goal: `03-browser-validation`
- Work unit: `W18`
- Type: `docs`

## Change target

- File: `bugs.md`
- Primary symbol or file scope: `UI bug rows and recovery schema`
- Subscope: `N/A`

## Objective

§ 4.1
Define the browser-story bug record and recovery evidence schema used whenever a story fails.

## Instructions

§ 5.1
Define bugs.md rows with story ID, reproduction actions, exact fixture state, expected result, actual result, severity, screenshot/evidence paths, investigation goal, fix goal, and retest story; require a recovery record before fixture cleanup or rerun.

## Acceptance criteria

§ 6.1
Every failed UI story has one complete bugs.md row with all named fields, preserved evidence, and linked retest story; no failure is hidden by resetting the profile first.

## Handoff

§ 7.1
W09-W11 can use the explicit bug schema and recovery sequence.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
