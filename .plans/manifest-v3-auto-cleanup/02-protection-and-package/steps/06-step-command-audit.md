# Step: 06-step-command-audit

## Ownership

- Goal: `02-protection-and-package`
- Work unit: `W17`
- Type: `verification`

## Change target

- File: `N/A`
- Primary symbol or file scope: `registered command and context-menu audit`
- Subscope: `N/A`

## Objective

§ 4.1
Verify every executable command in plan steps/companions is registered and the context-menu protection declaration matches its click handler.

## Instructions

§ 5.1
Audit commands.json against every executable command literal in steps and testing companions; audit manifest contextMenus/create against the onClicked menu ID and title/context.

## Acceptance criteria

§ 6.1
The command registry has an entry for each executable literal with a when context, and the context-menu declaration and handler ID/context match exactly.

## Handoff

§ 7.1
The package and plan command surfaces are internally consistent before browser stories run.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
