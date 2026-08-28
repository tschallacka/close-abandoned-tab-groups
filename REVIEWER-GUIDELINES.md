# Reviewer guidelines for fair feature-completeness scoring

## Purpose

These guidelines are for judging two implementations of the same request, especially when one implementation is more feature-complete than the other.

The central rule is:

> Judge against the request, not against an ever-growing wishlist discovered while reading the code.

A larger implementation should expose more behavior to inspect, but it should not be punished merely because it has more capabilities, more documentation, or more reviewable code. Additional code earns credit when it fulfills requested behavior or materially improves safety and usability. It earns a deduction only when it introduces a concrete defect, regression, or unreasonable risk.

## 1. Establish the contract before reading the implementations

Extract the smallest testable contract from the original request.

Separate it into:

- **Explicit requirements:** behavior directly requested by the user.
- **Necessary constraints:** behavior required to implement an explicit requirement safely.
- **Reasonable quality expectations:** maintainability, understandable UX, error handling, and basic validation.
- **Optional improvements:** useful ideas not required by the request.

Only the first two categories should drive functional-completeness scoring.

For the abandoned-tab-group request, the contract would be:

1. Automatically clean abandoned AI-controlled tab groups.
2. Clean groups that become empty after having tabs, where the browser API permits it.
3. At a fresh browser start, act on groups that already existed and are not open/collapsed.
4. Exclude groups created after startup, including groups in a new window.
5. Protect manually created groups.
6. Work as a Manifest V3 Chrome extension without requiring the user's repeated manual close-confirmation workflow.

The following are not automatically requirements unless the user asks for them:

- a settings page;
- support for every AI website;
- perfect AI ownership detection;
- a direct group-deletion API when the platform does not expose one;
- automated tests of every browser version;
- a polished onboarding flow;
- features discovered while reading the code.

## 2. Build a requirement ledger

Before assigning a score, create a ledger with one row per explicit requirement:

| Requirement | Evidence of implementation | Result | Confidence |
| --- | --- | --- | --- |
| Startup cleanup | Relevant event and filtering code | met / partial / missing | high / medium / low |
| Empty-group lifecycle | Relevant event and action | met / partial / missing | high / medium / low |
| Manual-group protection | Protection rule and exceptions | met / partial / missing | high / medium / low |

Use the same ledger for every candidate. Do not add rows merely because one candidate contains a feature the other lacks.

Classify each result as:

- **Met:** the supplied evidence implements the requested behavior.
- **Partially met:** the main path exists but an explicit scenario or safety condition is missing.
- **Missing:** no credible implementation path exists.
- **Unverified:** the code appears plausible, but the available review method cannot establish runtime behavior.

“Unverified” is not automatically “missing.” It is a confidence limitation and should affect the verification category, unless the code itself gives a strong reason to believe it cannot work.

## 3. Score feature coverage before code quality

Feature completeness must be visible in the score.

A recommended 10-point weighting is:

| Category | Points | What it measures |
| --- | ---: | --- |
| Explicit functional coverage | 5.0 | How many requested behaviors are implemented |
| Safety and requirement constraints | 2.0 | Protection, false-positive avoidance, destructive-action controls |
| Reliability and edge handling | 1.5 | Lifecycle timing, races, persistence, failure handling |
| Verification evidence | 1.0 | Tests, static checks, reproducible validation, or clearly stated limits |
| Usability and documentation | 0.5 | Whether a normal user can understand and operate it |

The weights may be adjusted for a different task, but they must be declared before comparing candidates.

Functional coverage should be scored positively. For example, if a candidate implements four of five requested behaviors, it should receive credit for those four. Do not start from a low score and subtract again for every conceivable enhancement.

A useful interpretation of the final score is:

- **1–2:** nonfunctional, unsafe, or almost entirely missing.
- **3–4:** substantial partial implementation; the main workflow is unreliable.
- **5–6:** workable prototype with one or more material gaps.
- **7–8:** meets the explicit request with manageable limitations.
- **9:** robust, well-validated implementation with only minor limitations.
- **10:** exceptional completeness, safety, validation, and polish for the stated scope.

A score of 10 does not mean “no imaginable future feature exists.”

## 4. Separate defects from wishlist items

Every criticism must be labeled:

- **Blocker:** prevents the requested product from working or creates a serious destructive risk.
- **Major defect:** materially fails an explicit scenario or makes normal use unreliable.
- **Moderate defect:** affects an important edge case but not the central workflow.
- **Minor defect:** polish, maintainability, or uncommon behavior.
- **Wishlist:** useful but not requested; no score deduction.

A wishlist item must not be converted into a defect merely because it would improve the product.

Examples:

- “The extension does not support every AI website” is a defect only if the request named those sites or required generic detection.
- “A manually named AI group can be misclassified” is a major safety concern if manual groups must always be protected.
- “There is no settings page” is a wishlist item unless the request requires user-configurable rules.
- “No browser test was run” affects verification confidence; it does not prove that every implementation behavior is broken.

## 5. Do not double-count one limitation

A single root limitation should produce one principal deduction.

For example, if Chrome does not expose direct empty-group deletion, do not separately deduct for:

- no direct API call;
- the workaround being necessary;
- the README documenting the limitation;
- the absence of a hypothetical perfect solution.

Instead:

1. Recognize the platform limitation.
2. Assess whether the implementation uses the best reasonable available path.
3. Deduct for a concrete failure or risk in that path.
4. Record any residual behavior as a limitation once.

Likewise, “manual AI-named groups are ambiguous” should not be deducted again under classification, protection, startup cleanup, and documentation unless there are distinct failures in each category.

## 6. Reward additional requested features fairly

When one candidate has more functionality, review the additional functionality on its own terms.

Ask:

1. Does it satisfy an explicit requirement?
2. Does it materially improve safety or usability?
3. Does it introduce a concrete defect or regression?
4. Is the criticism about the implementation, or only about a feature that could still be expanded?

Use this counterfactual test:

> If this feature were removed, would the implementation be less compliant, less safe, or less useful for the original request?

- If yes, its benefit belongs in the score.
- If no, it is optional and should not affect the baseline comparison.
- If the feature is beneficial but imperfect, award its benefit and deduct only for its demonstrated defect.

Do not punish a candidate for having more review surface. A richer implementation can legitimately receive a higher score even if it also has more minor findings.

## 7. Handle uncertainty separately from failure

When the reviewer cannot run Chrome, inspect external API documentation, or execute integration tests:

- mark the behavior **unverified**;
- state what code evidence supports it;
- state what evidence is missing;
- reduce the verification category proportionally;
- do not automatically mark the behavior as nonfunctional.

If static code clearly contradicts the requirement, mark it partial or missing even without runtime execution.

A review should distinguish:

- “The code does not call any cleanup action for empty groups” — direct failure.
- “The cleanup workaround may not work in every Chrome version” — uncertainty.
- “The reviewer did not test it” — verification limitation.

A static-only review may reasonably limit confidence, but it should not erase functional credit for a coherent implementation.

## 8. Review safety in proportion to the requested action

For destructive products, safety is important, but safety review must remain tied to the request.

Check:

- what objects are selected for deletion;
- whether user-created objects are excluded;
- whether state is rechecked immediately before deletion;
- whether protection is persistent and understandable;
- whether failures leave the user’s data intact;
- whether a workaround creates new user-visible state.

Reward conservative safeguards even when they make the implementation less feature-rich. Conversely, deduct for a concrete unsafe action, not merely because a theoretical race can be imagined.

## 9. Compare candidates only after independent scoring

Use this order:

1. Grade candidate A against the contract.
2. Grade candidate B against the same contract.
3. Compare their requirement ledgers.
4. Explain why one is better.
5. Identify trade-offs without forcing identical designs.

Do not let the first implementation establish a hidden standard that the second is judged against. Do not let the more feature-complete candidate be held to requirements invented from its own feature set.

A fair comparison can conclude:

- Candidate A is more complete and scores higher despite having a few more review findings.
- Candidate B is smaller but scores lower because it omits requested behavior.
- Candidate A has a risky optional feature, but the risk is isolated and does not erase credit for its other completed requirements.

## 10. Explain score movement

Every final score should include a short accounting:

- points awarded for explicit features;
- points awarded for safety and reliability;
- points withheld for concrete defects;
- points withheld for missing validation;
- items explicitly treated as wishlist and ignored.

Avoid unexplained statements such as “not production-ready” followed by a low score. “Production-ready” is a broad threshold; the user asked for a product against a particular request.

A good explanation looks like:

> This candidate receives credit for startup scoping, protection persistence, and the requested cleanup path. It loses points for one explicit lifecycle gap and for unverified browser behavior. The absence of a settings page is not scored because it was not requested.

## 11. Application to the tab-group judging case

The earlier comparison illustrates the asymmetry this guide is intended to prevent.

The more feature-complete implementation had substantial positive behavior:

- stronger startup snapshot and revalidation;
- more precise matching;
- stronger protection identity;
- serialized persistence;
- clearer defensive behavior.

The leaner implementation had a temporary-tab attempt for empty-group cleanup, but also broader matching, weaker revalidation, name-only protection, unsynchronized writes, and visible side effects.

A fair judge should award the first implementation credit for each of those completed safeguards and requested features. It should still identify any genuine missing empty-group behavior, but should not let that one gap erase multiple independently useful features. Similarly, the second implementation should receive credit for attempting empty-group handling, but that attempt should not outweigh its concrete safety and reliability weaknesses.

The final comparison should therefore make the trade-off explicit rather than treating both as nearly equivalent because both have limitations.

## 12. Required report format

Every comparative review should contain:

1. Scope and isolation method.
2. Exact contract extracted from the user request.
3. Declared scoring weights.
4. Requirement ledger for each candidate.
5. Score and rationale for each category.
6. Direct observations, inferences, assumptions, and uncertainties.
7. Findings labeled by severity.
8. Wishlist items explicitly excluded from deductions.
9. Comparative conclusion.
10. Workability recommendation.
11. Test and evidence limitations.
12. Reviewer session and telemetry details when available.

The report should make it possible for another reviewer to understand not only the score, but why the score moved and which judgments were deliberately not made.

