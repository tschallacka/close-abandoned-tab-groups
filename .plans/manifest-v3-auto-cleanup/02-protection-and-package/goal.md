# Goal: Ship protection controls and loadable package

## Current state and prior-goal handoffs

§ 2.1
<confirmed facts and prerequisite handoffs>

## Outcome and definition of done

§ 3.1
Users can protect a manually created group from the tab context menu, and the unpacked extension has a valid Manifest V3 package and concise usage documentation.

## Why this goal is needed

§ 4.1
<how this goal contributes to the initiative>

## Scope

§ 5.1
<included and explicitly excluded behavior>

## Affected files, systems, data, and interfaces

§ 6.1
<concrete affected areas>

## Dependencies and handoffs

§ 7.1
<prerequisites and precise downstream handoffs>

## Implementation approach, risks, and edge cases

§ 8.1
<approach, risks, and edge cases>

## Owned work units

§ 9.1
`W05` — Persist a normalized group signature when the user chooses Protect this tab group from the tab context menu.

§ 9.2
`W06` — Declare a valid Manifest V3 service worker and the minimum permissions required by cleanup, storage, and protection behavior.

§ 9.3
`W07` — Document cleanup rules, protection behavior, detector coverage, and unpacked installation.

§ 9.4
`W08` — Load the unpacked directory through chrome://extensions and verify Chrome accepts the MV3 manifest and starts the service worker.

## Testing requirement

| Test required | Rationale |
|---|---|
| yes | Manifest loading and the protection interaction are user-visible and require Chrome verification. |

## Goal-size exception
