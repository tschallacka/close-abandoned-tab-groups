# Step: 04-step-load

## Ownership

- Goal: `02-protection-and-package`
- Work unit: `W08`
- Type: `verification`

## Change target

- File: `N/A`
- Primary symbol or file scope: `Chrome extension load check`
- Subscope: `N/A`

## Objective

§ 4.1
Load unpacked package in a fresh disposable Chrome profile from chrome://extensions and record MV3/service-worker status and errors.

## Instructions

§ 5.1
Load the repository directory as an unpacked extension through `chrome://extensions` in the disposable profile. Save `ui-story-runs/evidence/W08/result.json` containing `{loadTimestamp,chromeVersion,manifestVersion,serviceWorkerRegistered,extensionId,errors:[]}` and `ui-story-runs/evidence/W08/result.png` showing the loaded extension's card and error state. Record `loadTimestamp` as an RFC3339 instant and `chromeVersion` as the visible full browser version. If loading fails or the service worker has an error, append a complete `bugs.md` row (actions, fixture state, expected/actual, severity, evidence path, investigation/fix goals, retest story), recover by removing/reloading the extension in the disposable profile, and do not pass W08.

## Acceptance criteria

§ 6.1
`result.json` has a valid RFC3339 `loadTimestamp`, non-empty `chromeVersion`, manifestVersion 3, a registered service worker, a non-empty extension ID, and `errors:[]`; `result.png` exists and visibly shows the no-error loaded state. Any failed run has its bugs.md recovery row before reset.

## Handoff

§ 7.1
W09-W11 consume `ui-story-runs/evidence/W08/result.json` and `.png` as their package-load prerequisite; they cannot start from a failed or undocumented load.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
