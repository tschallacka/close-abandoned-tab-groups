# Blind-agent independent assessment

This assessment was made from the original user request and the files produced on `blind`. It does not use the planning-assisted implementation as a correctness oracle.

Reviewed code: [blind branch on GitHub](https://github.com/tschallacka/close-abandoned-tab-groups/tree/blind) · [reviewed commit `55f3d65`](https://github.com/tschallacka/close-abandoned-tab-groups/commit/55f3d65)

## Verdict

The result is a workable prototype for a normal vibecoder, but not a fully reliable unattended extension. It should not be described as satisfying the manual-group guarantee without qualification, and it has not had real Chrome/browser validation.

## Requirement review

| Requirement | Assessment |
| --- | --- |
| Manifest V3 extension | Met statically. The manifest uses MV3 and a service worker. |
| Clean abandoned AI groups present at browser start | Mostly met. `onStartup` snapshots existing groups and targets collapsed groups whose names match the built-in AI pattern. |
| Exclude groups created after startup, including a new window | Met by the startup ID snapshot and later filtering. |
| Clean a group after its tabs are gone | Best effort only. The code tracks prior tabs and attempts a temporary-tab/remove-tab workaround because Chrome has no direct group-removal API. This needs real-browser testing. |
| Protect manually created groups | Partially met. Ordinary groups are not classified as managed, and a context-menu protection action exists. A manually created group with an AI-matching title is inherently ambiguous and can still be cleaned. |
| Avoid deleting manually organized AI-site tabs | Improved and reasonably safe. URLs alone are not used as the automatic signal after follow-up 1. |
| No confirmation clicks required | Intended by removing tabs programmatically, subject to Chrome behavior and permissions. |

## Findings

1. The implementation uses group title keywords as the ownership signal. That is a reasonable first-pass heuristic, but it is not proof that a group was created by an AI workflow.
2. The context-menu protection is keyed by lower-cased group name, not a stable group identity. Renaming or reusing a name can make protection surprising.
3. `closeEmptyGroup` creates a temporary tab in the target window, groups it, and removes it. This is a clever API workaround but can fail or have visible side effects; the catch block hides those failures.
4. The agent only performed static checks. No unpacked-extension load, startup restore, group lifecycle, protection, or multi-window scenario was exercised in Chrome.
5. The implementation's behavior is documented clearly enough for a prototype, including the API limitation.

## Workability decision

Accept as a prototype if the user's AI groups use recognizable AI titles and the user accepts the documented ambiguity for manually named AI groups. Do not call it fully complete until a Chrome test pass confirms startup timing, collapsed/open semantics, empty-group removal, and protection persistence.

The next high-value improvement would be an explicit opt-in/allowlist or per-group protection model that removes the need to infer ownership from names. Chrome does not expose group ownership, so the exact requirement “all manually created groups are automatically protected” cannot be guaranteed by an extension using the available APIs alone.
