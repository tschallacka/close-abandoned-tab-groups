# Step: 05-step-permissions

## Ownership

- Goal: `02-protection-and-package`
- Work unit: `W15`
- Type: `verification`

## Change target

- File: `N/A`
- Primary symbol or file scope: `permissions and API contract check`
- Subscope: `N/A`

## Objective

§ 4.1
Audit every chrome.* API against manifest permissions and README rationale; require tabGroups/tabs/storage/contextMenus and no host_permissions.

## Instructions

§ 5.1
Run node -e "JSON.parse(require('fs').readFileSync('manifest.json','utf8')); console.log('Manifest V3 OK')" and audit every chrome.* API against manifest permissions and README rationale; require no host_permissions.

## Acceptance criteria

§ 6.1
The manifest, source API usage, and README permission explanation agree exactly; the permission audit reports no missing or unnecessary declaration.

## Handoff

§ 7.1
W08-W11 can rely on a permission-complete package.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
