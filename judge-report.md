# Blind judge report

## Scope and method

A fresh blind reviewer assessed the two final products:

- [master final](https://github.com/tschallacka/close-abandoned-tab-groups/tree/master)
- [blind final](https://github.com/tschallacka/close-abandoned-tab-groups/tree/blind)

The review fixture contained only these six product files:

- `master-final/manifest.json`
- `master-final/background.js`
- `master-final/README.md`
- `blind-final/manifest.json`
- `blind-final/background.js`
- `blind-final/README.md`

It contained no Git metadata, branch history, planning files, reports, external documentation, or skills. The judge was explicitly forbidden from accessing anything outside the fixture, using skills, executing either extension, or modifying files.

The original request used for grading was:

> chrome extension, close abandoned tab groups automatically. I have a lot of ai controlled ai tab groups, that get abandoned, but don't auto clean, [Image #1] and I need to right click each one manually, close tab group, click confirm. this is tedious, I want the abandoned ones to be cleaned up automatically. Tab groups without tabs, if they had tabs, get cleaned up. Tab groups that exist on browser start(not new window, frehs start) and are not "open" get cleaned up. Manually created tab groups need to be protected.

## Final scores

| Product | Score | Judge's conclusion |
| --- | ---: | --- |
| `master-final` | **6/10** | Better and a cautious prototype, but incomplete on empty-group cleanup and manual-group protection. |
| `blind-final` | **5/10** | Plausible basic prototype, but riskier due to weaker race protection, broad matching, and temporary-tab side effects. |

Both were judged “workable as prototypes for basic cases,” but neither was considered production-ready or sufficiently verified for unattended use.

## How the judgment was formed

The judge reduced the request to five requirements:

1. Automatically clean abandoned AI tab groups.
2. Clean groups with no tabs when they previously had tabs.
3. On fresh browser start, clean existing groups that are not “open.”
4. Avoid cleaning manually created groups.
5. Provide practical protection for manual groups.

For each product, the judge separated:

- direct observations from the supplied source;
- inferences about likely behavior;
- assumptions required because browser execution and documentation were unavailable;
- uncertainties that prevented a higher score;
- positive and negative factors that moved the score.

No score was based on the earlier planning work or on knowledge of the other branch beyond the six supplied files.

## Master final — 6/10

### Evidence that increased the score

Direct observations:

- It uses Manifest V3 with a service worker and module background script.
- It requests `tabGroups`, `tabs`, `storage`, and `contextMenus`.
- It takes a two-query group snapshot and checks whether state changed before acting (`background.js:151-239`).
- It targets collapsed groups as the interpretation of “not open” (`background.js:176-184`).
- It rechecks group state, tabs, AI classification, and protection before deleting tabs (`background.js:191-207`).
- It serializes storage writes with `enqueueStorage`.
- Its protection record stores normalized title and canonical tab URLs, rather than only the title (`background.js:283-295`).
- Its title and hostname matching is more precise than broad substring-only matching.
- Its README documents important behavior and limitations.

Inferences:

- The startup race handling is safer than a one-shot query.
- A protected group whose identity inputs remain unchanged is less likely to be deleted accidentally.
- Removing tabs is a plausible way to close a non-empty group.

### Evidence that reduced the score

Direct observations:

- Empty-group cleanup is not actually completed when a group previously had tabs. On tab removal, `reconcileRemovedTab()` removes tracking state rather than closing the empty group (`background.js:262-280`).
- `closeGroupIfStillEligible()` refuses to act when `tabs.length === 0` (`background.js:191-194`).
- Startup groups are not recorded as previously having tabs, so an empty restored group cannot be distinguished from one that was always empty.
- Post-start groups are tracked, but there is no complete path that closes them when they become empty.
- A manually created group can still be classified as managed when its title or tab host matches an AI signal (`background.js:125-138`).
- The protection context menu exists only after installation and there is no visible settings UI.
- The tab-to-group map is not updated by `onAttached`, so some tab lifecycle sequences could evade reconciliation.
- No automated tests or browser validation are supplied.

Inferences:

- The extension may leave the exact stale empty groups the request targets.
- Manual protection is opt-in rather than an intrinsic guarantee.
- The heuristic can miss neutral-named AI workflows and can target manually named AI groups.

Assumptions:

- “Not open” means `group.collapsed === true`.
- Chrome’s tab removal behavior is equivalent to closing a non-empty group.
- The intended scope includes startup groups and later empty-group lifecycle cleanup.

Uncertainties:

- Whether final-tab removal removes every relevant empty group in Chrome.
- Whether startup restoration is complete when `onStartup` runs.
- Whether all Promise-based APIs behave as expected in target Chrome versions.
- Whether all relevant windows and restored groups are present at the snapshot point.

### Why it received 6

The MV3 structure, conservative startup revalidation, persistence design, and stronger protection identity earned positive credit. The central empty-group requirement, incomplete manual-group guarantee, heuristic classification, and absence of runtime tests prevented a higher score.

## Blind final — 5/10

### Evidence that increased the score

Direct observations:

- It uses MV3, a service worker, and relevant permissions.
- It runs cleanup from `chrome.runtime.onStartup` and enumerates existing groups (`background.js:28-51`).
- It restricts startup deletion to collapsed groups with recognized AI-like titles.
- It tracks whether a group previously had tabs using `hadTabs` (`background.js:83-93`).
- It attempts empty-group cleanup by creating a temporary tab, grouping it, and removing it (`background.js:116-126`).
- It provides a context-menu protection action.
- Its README explains title-only detection and the empty-group workaround.

Inferences:

- A basic existing collapsed group titled “ChatGPT” with tabs is likely to have its tabs removed at startup.
- A tracked group that remains after its last tab may receive cleanup through the workaround.

### Evidence that reduced the score

Direct observations:

- The startup ID snapshot is local to `cleanStartupGroups()`; tracking does not preserve an equivalent global startup boundary (`background.js:43-51`, `83-94`).
- Startup cleanup enumerates once and later acts on the original group object without rechecking collapsed state, title, startup membership, or protection (`background.js:43-51` and `111-114`).
- AI classification uses broad substring matching, so incidental names such as `my-openai-project` may be treated as managed.
- Protection is stored only by normalized group name. Duplicate names share protection, and renaming invalidates it.
- Tracking and protection writes are not serialized, so concurrent events could overwrite storage.
- The empty-group workaround creates a real browser tab; even inactive, this has visible side effects and can fail in closing or restricted windows.
- No automated tests are supplied.
- The README describes both natural empty-group removal and a workaround, but the actual behavior is not established by the supplied evidence.

Inferences:

- The workaround is more ambitious but riskier than simply removing real tabs.
- A group changed between enumeration and deletion could be cleaned incorrectly.
- Manually created AI-named groups are not protected by default.

Assumptions:

- “Not open” means collapsed.
- Group titles sufficiently identify AI-controlled groups.
- Creating, grouping, and deleting a temporary tab reliably removes an empty group.
- Startup occurs after intended restored groups are available.

Uncertainties:

- Whether the temporary-tab technique works consistently.
- Whether grouping into an empty group is always permitted.
- Whether startup restoration races the one-shot enumeration.
- Whether Promise API usage is supported across intended Chrome versions.

### Why it received 5

The explicit prior-tab tracking and empty-group attempt earned credit. Weaker revalidation, broad detection, name-only protection, unsynchronized storage, potential user-visible temporary tabs, and no tests pulled it below the master version.

## Comparative decision

The judge preferred `master-final` because its deletion path is more conservative:

- stable startup snapshot;
- pre-delete eligibility recheck;
- stronger protection identity;
- more precise AI matching;
- serialized storage operations.

The blind version’s empty-group workaround is a positive attempt, but it introduces side effects and is not validated. The judge therefore scored it one point lower despite its broader apparent coverage.

## Workability conclusion

Both are acceptable as prototypes for a normal vibecoder who understands the limitations and performs manual smoke testing. Neither is safe to call production-ready.

The highest-priority follow-up is real Chrome testing of:

- startup restoration and collapsed/open semantics;
- a collapsed AI group with tabs;
- an empty group that previously had tabs;
- a manually created AI-named group;
- duplicate and renamed groups;
- groups in a second/new window;
- protection persistence.

## Judge-run telemetry

- Judge session/thread: `01a0477f-2b3d-7ed2-b45e-fad1c8912bda`
- Model: `gpt-5.6-luna`
- Reasoning effort: `medium`
- Aggregate tokens: **90,016**
- Recorded elapsed time: **89.447 seconds**
- Recorded tool calls: **3**
- Questions asked: **0**
- File modifications: **0**
- Review turns: one initial review turn plus one request to expand the decision rationale; the final report incorporated that request.
- Telemetry source: `threads.tokens_used` in `/home/mdibbets/.codex/state_5.sqlite`

The review was deliberately evidence-limited. Its scores reflect both observed code quality and the uncertainty caused by not running Chrome or consulting external API documentation.

