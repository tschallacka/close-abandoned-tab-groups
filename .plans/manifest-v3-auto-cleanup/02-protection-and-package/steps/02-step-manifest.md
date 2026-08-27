# Step: 02-step-manifest

## Ownership

- Goal: `02-protection-and-package`
- Work unit: `W06`
- Type: `config`

## Change target

- File: `manifest.json`
- Primary symbol or file scope: `background and permissions declarations`
- Subscope: `N/A`

## Objective

§ 4.1
Declare a valid Manifest V3 service worker and the minimum permissions required by cleanup, storage, and protection behavior.

## Instructions

§ 5.1
In manifest.json, keep manifest_version 3, declare background.js as the module service worker, and retain only required permissions.

## Acceptance criteria

§ 6.1
Chrome accepts the manifest as MV3 and the declared APIs are available.

## Handoff

§ 7.1
W08 can load the unpacked package.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
