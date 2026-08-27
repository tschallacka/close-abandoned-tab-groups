# Verification: 04-step-load

## Automated tests

§ 2.1
In a fresh disposable profile, open chrome://extensions, click Load unpacked, select the repository directory, and save W08 result.json with RFC3339 loadTimestamp, full chromeVersion, manifestVersion, serviceWorkerRegistered, extensionId, and errors, plus result.png of the card. If the load or a story fails, write the bugs.md recovery row before removing the extension and recreating the fixture.
