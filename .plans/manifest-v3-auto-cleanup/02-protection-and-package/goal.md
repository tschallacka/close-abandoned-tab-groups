# Goal: Ship protection controls and loadable package

## Current state and prior-goal handoffs

§ 2.1
The current repository contains the initial Manifest V3 scaffold and the preceding plan work units. This goal owns the named files and receives only the handoffs stated in its dependencies.

## Outcome and definition of done

§ 3.1
Users can protect one specific group using a validated title-plus-tab-URL fingerprint, and the unpacked package has a valid Manifest V3 declaration, documented permissions, and installation instructions.

## Why this goal is needed

§ 4.1
This goal isolates one independently demonstrable outcome required for the extension to be useful and verifiable.

## Scope

§ 5.1
Only the files, symbols, browser flows, and proof units listed in this goal are in scope. Other behavior remains owned by the adjacent goals.

## Affected files, systems, data, and interfaces

§ 6.1
The affected files and symbols are exactly those listed by this goal's work-unit roster.

## Dependencies and handoffs

§ 7.1
Dependencies are recorded in the work-unit inventory. Completed units hand off their verified observable behavior to downstream units.

## Implementation approach, risks, and edge cases

§ 8.1
Follow the concrete instructions in each atomic step. Preserve the Manifest V3 service-worker constraint and verify user-visible behavior in Chrome.

## Owned work units

§ 9.1
`W05` — Persist a normalized group signature when the user chooses Protect this tab group from the tab context menu.

§ 9.2
`W06` — Declare a valid Manifest V3 service worker and the minimum permissions required by cleanup, storage, and protection behavior.

§ 9.3
`W07` — Document cleanup rules, protection behavior, detector coverage, and unpacked installation.

§ 9.4
`W08` — Load the unpacked directory through chrome://extensions and verify Chrome accepts the MV3 manifest and starts the service worker.

§ 9.5
`W15` — Verify declared permissions cover tab-group queries, tab URL inspection, tab removal, storage, and context menus, with no unnecessary host permissions.

§ 9.6
`W17` — Verify every executable command in plan steps/companions is registered and the context-menu protection declaration matches its click handler.

## Testing requirement

| Test required | Rationale |
|---|---|
| yes | Manifest loading and the protection interaction are user-visible and require Chrome verification. |

## Goal-size exception
