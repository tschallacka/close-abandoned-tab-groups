# Verification: 05-step-mocked-api-tests

## Automated tests

§ 2.1
Load background.js in node:vm with captured listener registrations and deterministic mocks for storage, timers, tabs, tabGroups, contextMenus, runtime, and console.warn; invoke every handler and assert exact calls.
