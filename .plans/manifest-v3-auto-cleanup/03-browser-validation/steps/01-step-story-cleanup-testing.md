# Verification: 01-step-story-cleanup

## Automated tests

§ 2.1
Verify W08's result.json fields and screenshot first. Use a fresh disposable Chrome profile. Click Load unpacked and select the repository. Click the tab-strip controls to create collapsed Claude with https://claude.ai/ and https://example.com/ tabs plus expanded Claude with https://claude.ai/. Close and reopen Chrome through normal UI. Record direct clicks/keys, exact fixture names/URLs, actual wait until the tab strip settles, screenshot path under ui-story-runs/evidence/US-01/, and pass/fail. If setup or assertion fails, mark US-01 bug found, preserve the screenshot/log, remove the extension and fixture tabs through UI, and rerun from a fresh profile only after recording bugs.md.
