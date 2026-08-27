# Work-unit inventory: manifest-v3-auto-cleanup

## Definition-of-done coverage

| Required outcome or proof | Work unit IDs | Notes |
|---|---|---|
| Collapsed AI groups present at fresh browser startup are closed | W01,W02,W09 | Implementation and browser proof |
| Manual and unrelated groups are protected from cleanup | W05,W10,W11 | Protection implementation and browser proof |
| The package loads as a Manifest V3 extension | W06,W07,W08 | Manifest, documentation, and Chrome load proof |
| Tracked groups are reconciled after tab removal | W03,W04 | Lifecycle implementation and syntax proof |
| AI detection is conservative and excludes unrelated groups | W02,W09,W11 | Detection implementation and browser proof |
| Concurrent and rejected Chrome API events do not corrupt state or crash the worker | W12,W13,W14 | Mocked API proof and runtime safeguards |
| The permissions contract is complete and verified | W06,W08,W15 | Manifest declaration, load proof, and permission audit |
| The mocked lifecycle behavior is executed and passes | W12,W16 | Test implementation and execution proof |
| Mocked lifecycle behavior is executed and passes | W12,W16 | Test implementation and execution proof |
| Tracked lifecycle and API failure behavior are safe | W03,W12,W13,W14,W16 | Lifecycle, mocks, serialization, error handling, and execution proof |
| Tracked groups are reconciled after tab removal | W03,W04 | Lifecycle implementation and syntax proof |
| AI detection is conservative and excludes unrelated groups | W02,W09,W11 | Detection implementation and browser proof |
| Concurrent and rejected Chrome API events do not corrupt state or crash the worker | W12,W13,W14 | Mocked API proof and runtime safeguards |
| The permissions contract is complete and verified | W06,W08,W15 | Manifest declaration, load proof, and permission audit |
| The mocked lifecycle behavior is executed and passes | W12,W16 | Test implementation and execution proof |
| Tracked lifecycle and API failure behavior are safe | W03,W12,W13,W14,W16 | Lifecycle, mocks, serialization, error handling, and execution proof |

| All executable commands and context-menu declarations are audited | W06,W08,W15,W17 | Command registry and package declaration proof |
| Every UI failure has preserved evidence and a complete recovery record | W18,W09,W10,W11 | Bug schema and story proof |

## Work units

| ID | Type | File | Primary symbol or file scope | Subscope | Intended change | Depends on | Goal | Step |
|---|---|---|---|---|---|---|---|---|
| W01 | source | `background.js` | `cleanCollapsedStartupGroups()` | `N/A` | Implement snapshotWithRetry: attempt at 0 ms, retry after 250 ms at most twice, await all group/tab queries into one immutable snapshot, and closeGroup querying/removing only target IDs with no same-pass retry after failure. | — | 01-core-lifecycle | 01-step-startup-cleanup |
| W02 | source | `background.js` | `isManagedGroup()` | `N/A` | Classify only whole normalized title tokens claude/chatgpt/openai/gemini/copilot/perplexity/artifacts/anthropic or exact hostnames claude.ai/chatgpt.com/chat.openai.com/gemini.google.com/copilot.microsoft.com/perplexity.ai; reject subdomains and lookalikes. | W01 | 01-core-lifecycle | 02-step-detection |
| W03 | source | `background.js` | `cleanEmptyTrackedGroups()` | `N/A` | Capture startupGroupIds once from the successful startup snapshot; track onCreated/onUpdated transitions; onRemoved post-querys the removed group and purges exactly its record only when empty, retaining state on query failure. | W02 | 01-core-lifecycle | 03-step-lifecycle |
| W04 | verification | `N/A` | `Node syntax check for background.js` | `N/A` | Run node --check background.js from repository root and require zero exit status. | W01,W02,W03 | 01-core-lifecycle | 04-step-syntax |
| W05 | source | `background.js` | `chrome.contextMenus.onClicked listener` | `N/A` | Persist schema-version 1 protection records containing normalized title, sorted normalized tab URL fingerprint, and protectedAt; compare the complete record before cleanup. | W02 | 02-protection-and-package | 01-step-protection |
| W06 | config | `manifest.json` | `background and permissions declarations` | `N/A` | Declare a valid Manifest V3 service worker and the minimum permissions required by cleanup, storage, and protection behavior. | W05 | 02-protection-and-package | 02-step-manifest |
| W07 | docs | `README.md` | `Behavior and Install locally sections` | `N/A` | Document cleanup rules, protection behavior, detector coverage, and unpacked installation. | W06 | 02-protection-and-package | 03-step-documentation |
| W08 | verification | `N/A` | `Chrome extension load check` | `N/A` | Load unpacked package in a fresh disposable Chrome profile from chrome://extensions and record MV3/service-worker status and errors. | W06,W07 | 02-protection-and-package | 04-step-load |
| W09 | verification | `N/A` | `US-01 startup cleanup story` | `N/A` | Browser story: exact Claude/URL fixtures, real Chrome restart, collapsed AI group gone, expanded AI group retained, screenshot and recovery evidence recorded. | W01,W02,W08,W18 | 03-browser-validation | 01-step-story-cleanup |
| W10 | verification | `N/A` | `US-02 manual protection story` | `N/A` | Run US-02 with two collapsed same-named Claude groups having distinct canonical URL fingerprints; protect one, restart Chrome, and record screenshot/result/recovery evidence. | W05,W08,W18 | 03-browser-validation | 02-step-story-protection |
| W11 | verification | `N/A` | `US-03 unrelated-group preservation story` | `N/A` | Browser story: collapsed Personal group with example.com survives a real Chrome restart, with direct UI, screenshot, and recovery evidence. | W01,W02,W08,W18 | 03-browser-validation | 03-step-story-preservation |
| W12 | test | `background.test.js` | `ChromeApiCleanupTest` | `N/A` | Mock every registered event and Chrome API with fake timers and process unhandledRejection capture; cover startup, lifecycle, protection, schema recovery, exact removals, retries, and warnings. | W01,W02,W03,W13,W14 | 01-core-lifecycle | 05-step-mocked-api-tests |
| W13 | source | `background.js` | `serialized storage operations` | `N/A` | Serialize every protected/tracked read-modify-write and cross-window reconciliation through a promise-tail queue; validate schema and replace malformed values safely. | W03,W05 | 01-core-lifecycle | 06-step-storage-serialization |
| W14 | source | `background.js` | `safe cleanup event handling` | `N/A` | Wrap onInstalled/onStartup/onCreated/onUpdated/onRemoved/context-menu and nested async operations with safeListener rejection logging and later-event continuity. | W13 | 01-core-lifecycle | 07-step-error-handling |
| W15 | verification | `N/A` | `permissions and API contract check` | `N/A` | Audit every chrome.* API against manifest permissions and README rationale; require tabGroups/tabs/storage/contextMenus and no host_permissions. | W06,W08 | 02-protection-and-package | 05-step-permissions |
| W16 | verification | `N/A` | `Mocked API test suite execution` | `N/A` | Run node --test background.test.js from the repository root; record Node version, exit status, and named passing cases from 08-step-mocked-suite. | W12,W13,W14 | 01-core-lifecycle | 08-step-mocked-suite |

| W17 | verification | `N/A` | `registered command and context-menu audit` | `N/A` | Verify every executable command in plan steps/companions is registered and the context-menu protection declaration matches its click handler. | W06,W08,W15 | 02-protection-and-package | 06-step-command-audit |
| W18 | docs | `bugs.md` | `UI bug rows and recovery schema` | `N/A` | Define the browser-story bug record and recovery evidence schema used whenever a story fails. | W08 | 03-browser-validation | 04-step-bug-schema |

## Decomposition review

- [x] Every definition-of-done item maps to one or more work units.
- [x] Every known affected file and changing symbol has its own work unit.
- [x] Every work unit has exactly one goal and one step.
- [x] Each goal has 2–10 work units, or records an allowed exception.
- [x] Each step has exactly one work unit and no unnamed incidental edits.
- [x] Dependencies form an executable order with no cycle.
