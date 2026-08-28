# Close Abandoned Tab Groups

Chrome extension that cleans up abandoned AI tab groups.

## Behavior

- On a fresh browser start, the extension snapshots the groups that already exist. Collapsed groups in that snapshot with a known AI-specific name are closed by removing their tabs.
- AI-managed groups are tracked as they are created, renamed, or receive tabs. When their final tab is removed, Chrome removes the now-empty group naturally.
- Groups created after browser startup—including groups in a new window—are not part of that startup cleanup.
- Groups that do not look AI-managed are left alone.
- Right-click any tab in a group and choose **Protect this tab group from automatic cleanup** to protect it. Protection is stored by group name and survives browser restarts.

The built-in detector recognizes Claude, ChatGPT/OpenAI, Gemini, Copilot, Perplexity, Anthropic, and Artifacts in group names. A group containing an AI website is not automatically treated as AI-managed, because that would risk deleting a group created manually by the user.

Chrome does not expose a `removeGroup` API. Removing the tabs is therefore the supported way to close a group. For a tracked group that remains visible after its last tab is gone, the extension briefly creates and removes a tab in that group to invoke Chrome's normal last-tab cleanup path.

## Install locally

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select this directory.
