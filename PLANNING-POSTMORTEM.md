# Planning Postmortem: Close Abandoned Tab Groups

Prepared: 2026-08-28

## Scope

This report covers the planning and adversarial-review phase for the Manifest V3 Chrome extension. It excludes later implementation work.

The planning objective was:

> Keep refining the plan until it passes adversarial review.

The plan ultimately reached:

- 17 adversarial review cycles
- 109 findings across cycles 1–16
- 0 blockers in cycle 17
- Approved review artifact
- 18 work units across 3 goals
- Structural validation passed
- Fix-key verification passed

## Starting request

The initial request was:

> chrome extension, close abandoned tab groups automatically. I have a lot of ai controlled ai tab groups, that get abandoned, but don't auto clean, and I need to right click each one manually, close tab group, click confirm. this is tedious, I want the abandoned ones to be cleaned up automatically. Tab groups without tabs, if they had tabs, get cleaned up. Tab groups that exist on browser start—not new window, fresh start—and are not “open” get cleaned up. Manually created tab groups need to be protected.

Additional constraints were added during planning:

- Manifest V3
- Git initialization
- GitHub repository
- MIT license
- Tschallacka author identity
- Durable, resumable plan
- Independent adversarial review

## Authoritative telemetry method

The token figures below were obtained from the planning benchmark telemetry helper:

```text
/home/mdibbets/git/ai-skills/benchmark/planning/telemetry.sh <session-id>
```

The helper resolved telemetry from:

```text
/home/mdibbets/.codex/state_5.sqlite
source: threads.tokens_used
```

No token figures were estimated.

For the parent thread, the database value is cumulative and includes work after the planning goal ended. Therefore, the planning total uses the last `token_count` event at the goal completion boundary, not the current live thread total.

## Token totals

| Scope | Input tokens | Output tokens | Reasoning output | Total usage tokens |
|---|---:|---:|---:|---:|
| Parent planning thread at goal completion | 34,575,240 | 123,246 | 23,053 | 34,698,486 |
| 17 reviewer sessions | — | — | — | 6,974,831 |
| **Planning total including reviewers** | — | — | — | **41,673,317** |

The goal system separately reported 296,713 tokens. That is a goal-counter value, not the full benchmark telemetry total. The benchmark telemetry is the more complete accounting for this report.

The parent thread’s current cumulative telemetry later grew beyond the planning boundary, so it is not used as the planning cost.

## Parent planning session

| Session ID | Goal elapsed time | Goal counter | Telemetry at planning boundary |
|---|---:|---:|---:|
| `01a044d5-b75c-71f1-9b1a-cb42264d5eb2` | 3,411 seconds / 56m 51s | 296,713 | 34,698,486 |

The large difference between the goal counter and telemetry total is an accounting distinction in the available systems, not a calculation error.

## Reviewer session statistics

All reviewers used the `chris` reviewer role and were instructed to use bounded, gated plan reads.

| Cycle | Session ID | Nickname | Elapsed seconds | Input | Output | Reasoning | Total tokens | Findings |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 1 | `01a044df-c1cd-7bf2-9c66-26507eb3c60c` | Lovelace | 126.937 | 264,992 | 4,992 | 1,866 | 269,984 | 14 |
| 2 | `01a044e3-bbad-75c3-9e60-69c7123bc922` | Aquinas | 149.672 | 413,922 | 6,067 | 2,611 | 419,989 | 9 |
| 3 | `01a044e7-5f52-7c12-8279-e6a45e2f1d48` | Harvey | 142.112 | 332,334 | 5,563 | 2,354 | 337,897 | 12 |
| 4 | `01a044ec-bb60-73f0-b962-e84bc613d3c5` | Lorentz | 539.782 | 630,438 | 6,980 | 2,475 | 637,418 | 6 |
| 5 | `01a044f7-35c7-7f02-a0fb-caad8619953a` | Russell | 225.482 | 517,089 | 5,849 | 2,244 | 522,938 | 7 |
| 6 | `01a044fb-c25e-7f03-8859-ae3dcba99801` | Jason | 167.226 | 530,504 | 6,558 | 2,400 | 537,062 | 6 |
| 7 | `01a044ff-c589-7371-a930-ebbec3ae50b2` | Dirac | 163.874 | 620,428 | 7,713 | 3,214 | 628,141 | 8 |
| 8 | `01a04505-a972-7451-9590-d279134057d2` | Mendel | 105.865 | 302,534 | 5,021 | 1,972 | 307,555 | 6 |
| 9 | `01a0450c-1c52-74c2-86a3-581f0fdaf71a` | Hegel | 135.697 | 250,900 | 6,832 | 4,206 | 257,732 | 7 |
| 10 | `01a0450f-3be4-73b1-a464-cfcc8397f984` | Raman | 91.335 | 129,698 | 4,390 | 2,527 | 134,088 | 4 |
| 11 | `01a04511-9a77-71b1-838d-9a3ced179afd` | James | 134.234 | 259,855 | 6,514 | 3,946 | 266,369 | 5 |
| 12 | `01a04514-a147-7791-b78e-5c6e1ebe1cad` | Mencius | 191.658 | 385,336 | 7,768 | 3,647 | 393,104 | 7 |
| 13 | `01a04518-ca7d-7123-a8bb-a8ac80141a1c` | Schrodinger | 134.168 | 380,382 | 6,241 | 3,433 | 386,623 | 2 |
| 14 | `01a0451c-48e4-7630-a5f7-245563422b2d` | Pasteur | 118.056 | 261,803 | 5,840 | 3,454 | 267,643 | 4 |
| 15 | `01a0451f-79bb-7623-bef5-055046229d09` | Carver | 124.120 | 270,012 | 6,140 | 3,458 | 276,152 | 6 |
| 16 | `01a0452c-ac50-7332-8068-c69ca9443514` | Tesla | 195.930 | 851,071 | 9,030 | 4,781 | 860,101 | 6 |
| 17 | `01a04538-9283-7a40-ae94-f9cc19a944d1` | Faraday | 101.383 | 467,928 | 4,107 | 2,341 | 472,035 | 0 |
| **Total / average** | — | — | **2,847.531 total** | — | — | — | **6,974,831** | **109** |

The reasoning column is reported as telemetry metadata and is a subset of the model’s output accounting; it should not be added again to the total.

## Plan construction

The plan was built as three goals:

1. Core lifecycle and startup cleanup
2. Protection and package correctness
3. Browser validation

It eventually contained 18 work units:

- Startup snapshot and retry logic
- Conservative AI detection
- Tab lifecycle tracking
- Syntax verification
- Context-menu protection
- MV3 manifest
- Documentation
- Chrome load validation
- Three browser stories
- Mocked Chrome API tests
- Storage serialization
- Safe rejection handling
- Permission audit
- Mocked test execution
- Command/context-menu audit
- Bug and recovery schema

Each unit had:

- One owner
- One goal and step
- Explicit dependencies
- Instructions
- Acceptance criteria
- Handoff requirements
- Testing companion

## Review progression

### Cycles 1–3: foundational gaps

The first 35 findings exposed missing detail in:

- Startup lifecycle
- Group/tab association
- Final-tab behavior
- Detection scope
- Protection persistence
- Test ownership
- Dependency decomposition

Response: split broad work into atomic units and define explicit data/state transitions.

### Cycles 4–6: retry and lifecycle precision

The next 19 findings focused on:

- Retry semantics
- Snapshot completeness
- Service-worker restart behavior
- Final-tab reconciliation
- Protection identity
- URL fingerprinting
- Error paths

Response: added exact snapshot shape, retry limits, query ordering, failure behavior, and persistence schemas.

### Cycles 7–9: reviewability and evidence

The next 21 findings focused on:

- Inventory visibility
- Coverage/dependency evidence
- Browser reproducibility
- Exact fixtures
- Recovery procedures
- Detector precision

Response: expanded inventory coverage, added browser story artifacts, exact URLs, evidence paths, timestamps, and bug-record requirements.

### Cycles 10–12: execution contracts

The next 16 findings focused on:

- Command registration
- Context-menu declarations
- Mocked event matrices
- Storage races
- Error-boundary behavior
- Malformed state recovery

Response: added command audits, test companions, serialized storage rules, queue behavior, and safe-listener contracts.

### Cycles 13–14: remaining lifecycle ambiguity

Six findings remained around:

- Settled startup snapshots
- Final-tab purge semantics
- Bug-schema recovery
- Evidence handoff

Response: made those contracts explicit and added W18 for the bug/recovery schema.

### Cycle 15: six blockers

AR-98 through AR-103 found that several contracts were still not executable:

- Snapshot settlement
- Group creation/update tracking
- Context-menu flow
- Cross-window reconciliation
- Warning ownership
- Chrome load evidence

Response: specified exact algorithms, API calls, result shapes, rejection boundaries, evidence fields, and recovery procedures.

### Cycle 16: six blockers

AR-104 through AR-109 found:

- Contradictory absolute versus post-settlement retry timing
- Duplicate warning ownership
- Removal races
- Empty-to-populated groups missed by lifecycle tracking
- Missing timestamp/version evidence fields
- Identical protection collisions

Response:

- Chose post-settlement 250 ms retry delays.
- Assigned warning ownership to `safeListener`.
- Added immediate removal-time revalidation.
- Added tracking through `tabs.onUpdated`.
- Added required W08 evidence fields.
- Documented title-plus-fingerprint collision behavior.

### Cycle 17: approval

The independent reviewer read all 18 work units and companions and reported:

- 0 blockers
- Approval artifact created
- Full-plan review approved

The final artifact is:

[approval.json](/home/mdibbets/git/close-abandoned-tab-groups/.plans/manifest-v3-auto-cleanup/approval.json)

## Stalls and operational failures

### Stale installed planning skill

The installed planning helper was behind the canonical planning repository. This initially made the inventory view appear incomplete and led to a temporary local workaround.

Impact:

- False review concern
- Additional investigation
- Shared-skill modification that was later superseded

Resolution:

- Reinstall the canonical planning skill
- Verify the installed helper against the source copy
- Use the canonical inventory reader

### Malformed reviewer CSV

One reviewer emitted multiple work-unit IDs in a field where the fix-key system expected one primary work unit.

Impact:

- Review consumption initially failed
- Fix keys were not minted

Resolution:

- Normalize each row to one primary work unit
- Re-run review consumption
- Mint fix keys successfully

### Fix-key self-certification

The first fix claims were created using the same session identity that minted the keys.

Impact:

- Approval gate rejected the otherwise valid review

Resolution:

- Re-mint with the independent reviewer identity
- Verify all claims
- Approve the plan

### Interrupted wait

One reviewer wait was interrupted before the reviewer finished. The reviewer process continued and was later collected successfully.

Impact:

- Temporary uncertainty about reviewer state
- Additional status check required

### No clarification questions

No questions were asked during planning.

This reduced interaction overhead but increased the risk of silently choosing interpretations. The important inferred decisions were later made explicit:

- Non-AI groups are preserved automatically.
- AI-looking manual groups require explicit protection.
- Detection uses exact title tokens and exact hostnames.
- Identical title/fingerprint groups share protection.
- Browser execution is separate from plan approval.

## Critical review of the planning skill

### Strengths

- Bounded gated reads reduce accidental context overload.
- Atomic work units make ownership and dependencies inspectable.
- Testing companions expose non-executable prose.
- Independent fresh reviewers found real correctness problems.
- Fix-key claims prevent unsupported “resolved” statuses.
- Durable plan files survive compaction and handoff.
- The final approval required an actual independent zero-blocker review.

### Weaknesses

- Skill-version drift was not detected at the beginning.
- The reviewer input format was not validated before consumption.
- Finding resolution lacked one integrated helper command.
- Approval status and implementation completion were easy to confuse.
- Review rationale was not automatically refreshed after later cycles.
- Agent token and timing telemetry was not surfaced in reviewer reports.
- The initial plan was substantially under-specified, producing 109 findings and 17 cycles.
- The workflow had no automatic early warning that the review cost was becoming disproportionate.

### Recommended changes

1. Add a canonical-version compatibility check before plan creation.
2. Validate reviewer CSV artifacts before archiving or minting keys.
3. Add a first-class “resolve finding” command that updates status, records evidence, and creates the claim.
4. Require reviewer reports to include session ID, elapsed time, and telemetry lookup status.
5. Separate gates visibly into:
   - structurally valid
   - adversarially approved
   - implementation complete
6. Refresh review rationale automatically when a newer cycle supersedes it.
7. Add an explicit assumptions section to new plans.
8. Add a review-cycle cost signal after repeated findings.
9. Preserve the planning-boundary token snapshot, rather than relying only on the live cumulative thread total.
10. Add a standard postmortem template containing token accounting and reviewer-session tables.

## Final assessment

The planning skill was effective but operationally expensive.

The final approval is credible: 17 fresh review cycles progressively tightened the plan, and the final independent reviewer found no remaining blockers. However, the process consumed:

- 34,698,486 parent planning tokens at the planning boundary
- 6,974,831 reviewer tokens
- 41,673,317 total planning-related tokens by telemetry

The largest avoidable costs were stale skill installation, repeated contract refinement, reviewer CSV incompatibility, and fix-key workflow friction.

The plan passed adversarial review. Implementation and browser validation remain separate completion gates.

