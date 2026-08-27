# Step: 03-step-documentation

## Ownership

- Goal: `02-protection-and-package`
- Work unit: `W07`
- Type: `docs`

## Change target

- File: `README.md`
- Primary symbol or file scope: `Behavior and Install locally sections`
- Subscope: `N/A`

## Objective

§ 4.1
Document cleanup rules, protection behavior, detector coverage, and unpacked installation.

## Instructions

§ 5.1
Update README.md so cleanup eligibility, exact protection fingerprint, manual AI-looking-group limitation, permissions, and installation behavior match the implementation plan.

## Acceptance criteria

§ 6.1
README.md contains no claim that all manually created AI-looking groups are auto-detectable or automatically protected; its permission and setup claims match manifest.json.

## Handoff

§ 7.1
W08 and W15 can validate the documented package contract.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
