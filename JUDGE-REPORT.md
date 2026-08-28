# Judge report: completeness-aware blind review

Public products: [master branch](https://github.com/tschallacka/close-abandoned-tab-groups/tree/master) · [blind branch](https://github.com/tschallacka/close-abandoned-tab-groups/tree/blind)

This replaces the earlier judge report. A fresh judge read REVIEWER-GUIDELINES.md first and applied its completeness-first rubric.

## Method and isolation

The judge received an isolated fixture containing only the three product files for each variant and REVIEWER-GUIDELINES.md. It contained no Git metadata, branch history, prior reports, planning artifacts, skills, external documentation, or browser access. The judge did not execute either extension or modify files.

The original contract was:

1. Automatically clean abandoned AI-controlled tab groups.
2. Clean groups that become empty after having tabs, where Chrome permits it.
3. At fresh browser start, clean existing groups that are not open/collapsed.
4. Exclude groups created after startup, including new windows.
5. Protect manually created groups.
6. Work as a Manifest V3 extension without repeated manual confirmation.

Necessary constraints were avoiding unrelated deletion, persistent protection, destructive-action revalidation, and the safest available path where Chrome lacks direct group removal. Settings UI, every AI website, perfect ownership detection, automated browser tests, and broader configurability were explicitly treated as wishlist items.

## Scoring weights

| Category | Weight |
| --- | ---: |
| Explicit functional coverage | 5.0 |
| Safety and requirement constraints | 2.0 |
| Reliability and edge handling | 1.5 |
| Verification evidence | 1.0 |
| Usability and documentation | 0.5 |
| **Total** | **10.0** |

The products were scored independently before comparison. Missing browser execution reduced verification confidence; it did not automatically remove functional credit supported by the source.

## Requirement ledger

| Requirement | Master-final | Blind-final |
| --- | --- | --- |
| Automatic AI-group cleanup | Met for title tokens and exact AI hostnames | Partial; title matching only |
| Empty-group lifecycle | Partial/missing; final-tab handling removes tracking but no cleanup action | Intended cleanup path exists; runtime unverified |
| Startup cleanup | Met; stable snapshot, retries, collapsed selection, revalidation | Met in intended path |
| Exclude post-start/new-window groups | Met through startup IDs | Met through startup IDs |
| Manual-group protection | Met when explicitly protected; ownership ambiguity remains | Partial; protection is name-only |
| MV3/no repeated confirmation | Met in supplied static evidence | Met in supplied static evidence |

“Unverified” means runtime behavior was not established, not that the code was automatically considered broken.

## Master-final: 8.05/10

### Functional coverage: 4.25/5.0

The judge awarded credit for automatic recognized-AI cleanup, startup snapshot/collapsed cleanup, excluding later groups and new windows, persistent protection, and MV3 programmatic removal.

0.75 was withheld because post-start groups that lose their final tab are tracked but do not receive an actual empty-group cleanup action. Master’s detector also received credit for recognizing exact AI hostnames as well as title tokens.

### Safety and constraints: 1.75/2.0

Direct positive observations:

- startup stability is checked;
- candidates are re-read before removal;
- collapsed state, tabs, AI eligibility, and protection are rechecked;
- protection uses normalized titles and canonicalized tab URLs;
- unknown/non-AI-looking groups are left alone.

A moderate deduction was applied because a manually created group containing a recognized AI hostname can still be classified as managed unless explicitly protected. This is one ownership ambiguity, not multiple deductions.

### Reliability and edge handling: 1.15/1.5

Positive signals include startup retries, defensive handling of disappearing objects, serialized storage writes, and defensive tab-removal reconciliation.

The major defect is the incomplete empty-group lifecycle. The non-persistent in-memory tab-to-group map was treated as secondary uncertainty, not as a duplicate full deduction.

### Verification: 0.45/1.0

The source and README provide coherent static evidence. No browser execution, automated tests, or reproducible runtime validation was available. This reduced verification only.

### Usability and documentation: 0.45/0.5

Installation, detection, startup behavior, protection, and the new-window boundary are documented. A settings page was not required.

### Score movement

The score rose because the implementation covers most explicit behaviors and adds concrete defensive safeguards. It fell for one material lifecycle omission, one safety ambiguity, and limited verification—not for optional features it did not implement.

## Blind-final: 6.95/10

### Functional coverage: 4.15/5.0

The judge awarded credit for automatic title-matched cleanup, startup cleanup, excluding post-start/new-window groups, an explicit attempted empty-group path for tracked groups with prior tabs, MV3 operation, and a protection workflow.

The score was reduced because title-only matching misses some AI-controlled groups and protection is less complete. These are concrete contract differences, not penalties for being smaller.

### Safety and constraints: 1.15/2.0

Positive signals include startup/later-group separation, excluding non-title-matched groups, documented title-only behavior, and persistent protection.

Deductions were:

- major: protection is keyed only by normalized name, so duplicate names share protection and renames can invalidate it;
- moderate: broad substring matching can select incidental names;
- moderate: the temporary-tab workaround creates real browser state and has side-effect risk;
- moderate: cleanup lacks immediate state revalidation.

The workaround was not double-counted as both a platform limitation and a defect; only its concrete side effects were scored.

### Reliability and edge handling: 0.8/1.5

Credit was awarded for lifecycle tracking, prior-tab recording, and defensive catches.

Deductions were:

- major: storage updates are not serialized and can overwrite stale tracking state;
- moderate: removal cleanup can race with tracking and miss a prior-tab transition;
- runtime success of the temporary-tab path remains unverified.

### Verification: 0.4/1.0

The implementation is statically plausible and documented, but no Chrome execution, automated test, or browser-version validation was supplied. This reduced evidence quality, not proven runtime correctness.

### Usability and documentation: 0.45/0.5

Installation and the title-only policy are documented. No settings UI was required.

### Score movement

The score rose for its explicit empty-group attempt and lifecycle coverage. It fell for concrete protection identity, matching precision, storage concurrency, revalidation, and side-effect risks. It was not penalized for absent wishlist features.

## Severity-labelled findings

### Master-final

- **Major:** empty groups resulting from final-tab removal are not actually closed.
- **Moderate:** AI-host detection can classify a manually created AI-site group as managed.
- **Uncertainty:** browser runtime and service-worker timing were not tested.
- **Wishlist, not scored:** settings UI, configurable detectors, comprehensive browser tests.

### Blind-final

- **Major:** name-only protection is not group-specific.
- **Major:** unsynchronized storage can lose tracking updates.
- **Moderate:** broad substring matching can create false positives.
- **Moderate:** no immediate pre-delete state revalidation.
- **Moderate:** temporary-tab cleanup has user-visible side effects.
- **Uncertainty:** workaround and event timing were not tested.
- **Wishlist, not scored:** configurable matching, URL detection, settings UI.

## Comparative judgment

Master-final scored higher because it combines more precise matching, stronger protection identity, serialized persistence, stable startup snapshotting, immediate candidate revalidation, and more conservative behavior around uncertain state.

Blind-final’s empty-group attempt is real positive functionality and was credited. It did not outweigh the blind version’s weaker protection, concurrency handling, matching precision, and destructive revalidation.

The comparison does not treat “more code” as inherently better. Each extra feature was credited only when it fulfilled the contract or materially improved safety; deductions were made only for concrete defects.

## Workability

Master-final is the better choice for a normal vibecoder and is a strong, workable prototype. Its known gap is empty-group lifecycle completion.

Blind-final is also a usable basic prototype, but its name-only protection, broad matching, unsynchronized storage, and temporary-tab workaround make it less suitable for unattended use.

Neither should be called production-ready without Chrome validation.

## Recommendation

Choose master-final: **8.05/10**, compared with blind-final at **6.95/10**. Before release, validate startup restoration, collapsed/open semantics, empty-group handling, manually named AI groups, duplicate/renamed groups, new windows, and protection persistence in Chrome.

## Fresh judge metadata

- Judge session: 01a047e5-ed2e-76b2-a77a-958bc40a81f9
- Model: gpt-5.6-luna
- Reasoning effort: medium
- Aggregate tokens: 88,467
- Recorded elapsed time: 87.150 seconds
- Recorded review tool calls: 3
- Questions asked: 0
- Files modified by judge: 0
- Telemetry source: threads.tokens_used

