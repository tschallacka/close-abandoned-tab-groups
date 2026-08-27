# Goal: Validate the extension in Chrome

## Current state and prior-goal handoffs

§ 2.1
The current repository contains the initial Manifest V3 scaffold and the preceding plan work units. This goal owns the named files and receives only the handoffs stated in its dependencies.

## Outcome and definition of done

§ 3.1
Required browser stories pass from isolated, disposable Chrome profiles with exact tab/group fixtures and recorded direct UI actions, screenshots, and post-restart outcomes.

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
Each story starts from a fresh disposable Chrome profile with only the unpacked extension and named fixture tabs/groups. The browser actions create exact names and URLs, restart the profile through normal UI controls, and capture one decisive screenshot plus the visible group/tab outcome.

## Owned work units

§ 9.1
`W09` — Using disposable Claude-like groups, verify a collapsed AI group is closed after browser startup while an expanded AI group remains.

§ 9.2
`W10` — Verify the tab context-menu Protect action prevents cleanup of a protected AI-looking group.

§ 9.3
`W11` — Verify a manually created non-AI group survives startup cleanup, including when it is collapsed.

§ 9.4
`W18` — Define the browser-story bug record and recovery evidence schema used whenever a story fails.

## Testing requirement

| Test required | Rationale |
|---|---|
| yes | This goal consists entirely of required browser stories. |

## Goal-size exception
