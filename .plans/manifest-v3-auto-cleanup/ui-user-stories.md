# UI user stories: manifest-v3-auto-cleanup

| ID | Persona / precondition | Browser actions | Interaction evidence | Expected observable result | Status | Evidence | Related work units | Run cache |
|---|---|---|---|---|---|---|---|---|
| US-03 | A user with manually organized tabs | Create a non-AI-named group, click its group control to collapse it, and reload the extension. | Click the tab-strip UI to create and collapse the group, then reload the extension. | The manually created non-AI group remains. | 💤 untested | — | W01,W02,W08,W11 | `ui-story-runs/US-03.md` |
| US-02 | A user with a manual group | Open a tab in a Claude-named group, right-click the tab, and click Protect this tab group from automatic cleanup. | Right-click the tab and click the visible Protect action, then restart the disposable profile. | The protected group remains after startup cleanup. | 💤 untested | — | W05,W08,W10 | `ui-story-runs/US-02.md` |
| US-01 | A user with abandoned AI groups | Open chrome://extensions, click Reload for the unpacked extension, and restart the disposable Chrome profile. | Click Reload for the extension and use the browser UI to create/leave a collapsed Claude-named group before restarting. | The collapsed AI group is gone after startup; an expanded Claude group remains. | 💤 untested | — | W01,W02,W08,W09 | `ui-story-runs/US-01.md` |
