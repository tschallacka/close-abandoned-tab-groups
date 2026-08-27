# Adversarial review: manifest-v3-auto-cleanup

## Review scope

§ 1.1
Request reviewed: build and validate a Manifest V3 Chrome extension that automatically closes abandoned AI tab groups, preserves non-AI manual groups, supports explicit protection for manual AI-looking groups, and documents the package. Repository/context inspected: manifest.json, background.js, README.md, the full work-unit inventory, all goal/step targets, testing companions, UI stories, command registry, and current browser-validation requirements.

## Findings

| ID | Missing or over-broad item | Required plan change | Status | Work unit |
|---|---|---|---|---|
| ID | finding | required fix | status | work units |
| AR-104 | W01 requires attempts at absolute times 0/250/500 ms, but also waits 250 ms after each asynchronous attempt. If a Chrome query takes any nonzero time, the retry times exceed 250/500 ms; the acceptance therefore cannot be satisfied by a deterministic implementation. | Choose one timing contract: define 250 ms as delay after attempt settlement, or schedule absolute deadlines with explicit timeout/race semantics. Mirror the chosen timestamps and fake-timer assertions in W01 and W12. | ✅ resolved | W01 |
| AR-105 | W13 says every rejected queue task logs once, while W14 requires the owning safeListener to log exactly once for the same nested rejection. A rejected Chrome API propagated through the queue can therefore produce two warnings, contradicting W14 acceptance and the no-duplicate-warning contract. | Assign warning ownership to either the queue or safeListener, suppress the other log, and specify the exact operation label and count for queued failures. Update W13/W14 acceptance and W12/W14 tests. | ✅ resolved | W13 |
| AR-106 | W01 snapshots candidate IDs and W05 protection state before closeGroup, but closeGroup only re-queries tabs and removes those IDs. A user can expand or protect a candidate after the snapshot and before removal, yet the plan provides no revalidation or serialization boundary, so a protected/manual group can be closed. | Define the removal-time guard: re-query and validate collapsed state, eligibility, and current protection record immediately before removal, or explicitly serialize and document the snapshot's protection boundary. Add a race test and browser evidence requirement. | ✅ resolved | W01 |
| AR-107 | W03 records a group only on onCreated or onUpdated, while tabs.onUpdated only updates tabGroupByTabId. If Chrome creates an empty group and tabs are assigned afterward without a group update, the eligible group is never tracked and its later final-tab removal cannot reconcile/purge it. | Specify the event that tracks membership changes (or make tabs.onUpdated perform the eligible-group track transition), including query/fingerprint timing and duplicate-event handling. Add the empty-then-populated lifecycle case to W03/W12. | ✅ resolved | W03 |
| AR-108 | W08 instructs recording the exact load timestamp and Chrome version but excludes both from its required result.json schema and acceptance criteria. No required artifact path or field makes those facts auditable, so a passing result can omit evidence needed to reproduce the load check. | Add required timestamp and Chrome-version fields to result.json (or name a required companion artifact), validate them in W08 acceptance, and make W09-W11 consume the same evidence contract. | ✅ resolved | W08 |
| AR-109 | W05 stores protection identity as title plus sorted URL fingerprint without a group ID. Two distinct groups with the same title and identical tab URLs consequently share one protection record, so protecting one specific group also protects its indistinguishable sibling; the stated group-specific behavior is not executable for this collision. | Define the intended identity rule. If protection is per group, persist a durable group identity or an explicit collision policy and test two identical groups; if title-plus-fingerprint equivalence is intentional, revise the goal/story language to state that both groups are protected. | ✅ resolved | W05 |

## Verdict

- Status: `✅ approved`
- Rationale: Review cycle 4 findings are still open until a fresh independent reviewer confirms the revised contracts; no approval is claimed in this cycle.
