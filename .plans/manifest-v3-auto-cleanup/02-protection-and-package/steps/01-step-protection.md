# Step: 01-step-protection

## Ownership

- Goal: `02-protection-and-package`
- Work unit: `W05`
- Type: `source`

## Change target

- File: `background.js`
- Primary symbol or file scope: `chrome.contextMenus.onClicked listener`
- Subscope: `N/A`

## Objective

§ 4.1
Persist schema-version 1 protection records containing normalized title, sorted normalized tab URL fingerprint, and protectedAt; compare the complete record before cleanup.

## Instructions

§ 5.1
The context-menu click handler receives `{menuItemId,tab}` and proceeds only for the declared tab menu ID. It queries the clicked tab's group with `tabGroups.get(tab.groupId)`, then queries all tabs in that group; missing tab/group, `groupId < 0`, or any invalid URL returns an ineligible/error result, logs the named protection operation, and writes nothing. Canonicalize each valid URL with `new URL`; lowercase protocol/hostname, omit fragment and default port, retain pathname/search from URL serialization, sort canonical URLs lexicographically, and join with newline. Protection identity intentionally is the equivalence pair `{normalizedTitle,fingerprint}` rather than transient Chrome group ID; an exact collision means all matching groups are protected, because group IDs are not a durable restart identity. The handler writes exactly one schema-version-1 protection record `{title,fingerprint,protectedAt}` through the storage queue. Startup cleanup computes the same complete record for each target and skips removal only on exact title plus fingerprint match; changed or invalid data never matches.

## Acceptance criteria

§ 6.1
The click handler's declaration, ID, group/tab lookups, error branches, and one queued record write are covered; same title with different canonical URL lists does not share protection; two identical title/fingerprint groups are both protected under the explicit collision policy; invalid or changed URLs do not match; unchanged title and fingerprint remain protected after restart.

## Handoff

§ 7.1
W10 can rely on a stable version-1 record and canonical fingerprint comparison.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
