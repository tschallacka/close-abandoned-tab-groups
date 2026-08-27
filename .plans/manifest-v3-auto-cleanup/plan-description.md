# Plan: Manifest V3 automatic cleanup for abandoned AI tab groups

## Current state

§ 2.1
The repository started without source files or usable Git metadata. A Manifest V3 scaffold now exists with manifest.json, background.js, and README.md. No automated test suite or browser-run evidence exists yet.

## Desired outcome

§ 3.1
A loadable Chrome Manifest V3 extension automatically closes abandoned AI-managed tab groups, preserves manually created and unrelated groups, supports durable manual protection, and has browser evidence for the required flows.

## Approach

§ 4.1
Use a service worker with chrome.runtime.onStartup, chrome.tabGroups, chrome.tabs, chrome.storage, and contextMenus events. Identify AI-managed groups from names and AI-site URLs, close collapsed candidates on browser startup, track group lifecycle, and protect groups by normalized name signature.

## Scope

§ 5.1
Included: startup cleanup of collapsed AI groups, lifecycle bookkeeping, empty-group handling, manual protection, MV3 packaging, documentation, and Chrome verification. Excluded: closing expanded groups, modifying manually created groups without an AI signal, remote sync, and a settings UI for custom patterns.

## Affected areas

§ 6.1
manifest.json declares the MV3 service worker and permissions. background.js owns group detection, cleanup, persistence, context-menu protection, and event wiring. README.md documents behavior and local installation.

## Constraints and decisions

§ 7.1
Manifest V3 compatibility is mandatory. The extension protects non-AI manual groups by default. A manually created group that intentionally uses an AI-looking name or AI-site tabs cannot be distinguished from an automated group by Chrome; it must be explicitly protected through the tab context menu before cleanup. Protection uses schema-versioned title and sorted tab-URL fingerprints.

## Risks and open questions

§ 8.1
Chrome does not expose a creator identity for a tab group, so provenance cannot be inferred perfectly. The detector must remain conservative; users can protect a group before cleanup. Browser verification should confirm the exact Chrome version and whether the extension context-menu event is available in the test profile.

## Environment facts

§ 9.1
Verification target: a local Chrome profile with the unpacked extension loaded from chrome://extensions. Create disposable tabs and groups through the browser UI, then observe group closure and protection. No authenticated application route is required.

## Approach decisions

§ 10.1
A service worker was chosen because Manifest V3 disallows persistent background pages. Tab removal is the cleanup primitive because chrome.tabGroups has no direct close-group method. Name and URL heuristics are used because Chrome does not identify whether a group was manually or programmatically created. This keeps the package MV3-compatible while making cleanup observable and reversible through explicit protection.

## UI classification

- UI affected: yes
- Rationale: This keeps the package MV3-compatible while making cleanup observable and reversible through explicit protection.

## UI validation

- Required: yes
- Browser target: Chrome extension loaded from chrome://extensions
- Story artifact: `ui-user-stories.md`

## Adversarial review

- Artifact: `adversarial-review.md`
- Status: ✅ approved
