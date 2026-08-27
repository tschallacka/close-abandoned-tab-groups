# Work-unit inventory: manifest-v3-auto-cleanup

## Definition-of-done coverage

| Required outcome or proof | Work unit IDs | Notes |
|---|---|---|

| Collapsed AI groups present at fresh browser startup are closed | W01,W02,W09 | Implementation and browser proof |

| Manual and unrelated groups are protected from cleanup | W05,W10,W11 | Protection implementation and browser proof |

| The package loads as a Manifest V3 extension | W06,W07,W08 | Manifest, documentation, and Chrome load proof |

| Tracked groups are reconciled after tab removal | W03,W04 | Lifecycle implementation and syntax proof |

| AI detection is conservative and excludes unrelated groups | W02,W09,W11 | Detection implementation and browser proof |

## Work units

| ID | Type | File | Primary symbol or file scope | Subscope | Intended change | Depends on | Goal | Step |
|---|---|---|---|---|---|---|---|---|

| W01 | source | `background.js` | `cleanCollapsedStartupGroups()` | `N/A` | Close collapsed AI-managed groups during chrome.runtime.onStartup while leaving expanded, protected, and unrelated groups untouched. | — | 01-core-lifecycle | 01-step-startup-cleanup |

| W02 | source | `background.js` | `isManagedGroup()` | `N/A` | Classify a group as AI-managed from its title or tab URL using the documented conservative detector. | W01 | 01-core-lifecycle | 02-step-detection |

| W03 | source | `background.js` | `cleanEmptyTrackedGroups()` | `N/A` | Reconcile tracked group IDs after tab removal without deleting unrelated groups or inventing cleanup for unknown groups. | W02 | 01-core-lifecycle | 03-step-lifecycle |

| W04 | verification | `N/A` | `Node syntax check for background.js` | `N/A` | Verify the service-worker source parses as JavaScript. | W01,W02,W03 | 01-core-lifecycle | 04-step-syntax |

| W05 | source | `background.js` | `chrome.contextMenus.onClicked listener` | `N/A` | Persist a normalized group signature when the user chooses Protect this tab group from the tab context menu. | W02 | 02-protection-and-package | 01-step-protection |

| W06 | config | `manifest.json` | `background and permissions declarations` | `N/A` | Declare a valid Manifest V3 service worker and the minimum permissions required by cleanup, storage, and protection behavior. | W05 | 02-protection-and-package | 02-step-manifest |

| W07 | docs | `README.md` | `Behavior and Install locally sections` | `N/A` | Document cleanup rules, protection behavior, detector coverage, and unpacked installation. | W06 | 02-protection-and-package | 03-step-documentation |

| W08 | verification | `N/A` | `Chrome extension load check` | `N/A` | Load the unpacked directory through chrome://extensions and verify Chrome accepts the MV3 manifest and starts the service worker. | W06,W07 | 02-protection-and-package | 04-step-load |

| W09 | verification | `N/A` | `US-01 startup cleanup story` | `N/A` | Using disposable Claude-like groups, verify a collapsed AI group is closed after browser startup while an expanded AI group remains. | W01,W02,W08 | 03-browser-validation | 01-step-story-cleanup |

| W10 | verification | `N/A` | `US-02 manual protection story` | `N/A` | Verify the tab context-menu Protect action prevents cleanup of a protected AI-looking group. | W05,W08 | 03-browser-validation | 02-step-story-protection |

| W11 | verification | `N/A` | `US-03 unrelated-group preservation story` | `N/A` | Verify a manually created non-AI group survives startup cleanup, including when it is collapsed. | W01,W02,W08 | 03-browser-validation | 03-step-story-preservation |

## Decomposition review

- [x] Every definition-of-done item maps to one or more work units.
- [x] Every known affected file and changing symbol has its own work unit.
- [x] Every work unit has exactly one goal and one step.
- [x] Each goal has 2–10 work units, or records an allowed exception.
- [x] Each step has exactly one work unit and no unnamed incidental edits.
- [x] Dependencies form an executable order with no cycle.
