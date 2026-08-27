# Verification: 03-step-lifecycle

## Automated tests

§ 2.1
Seed tabGroupByTabId from startup and update events; cover an empty eligible group populated through tabs.onUpdated without groups.onUpdated, duplicate events preserving createdAt, and managed-to-unmanaged transitions. Then remove a tab with only tabId/windowId/isWindowClosing; assert mapped final-tab purge, missing-map no-op, post-removal non-empty retention, and query-failure retention.
