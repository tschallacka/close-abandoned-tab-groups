# Close Abandoned Tab Groups

Chrome extension that cleans up abandoned AI tab groups.

## Behavior

- On a fresh browser start, the extension takes a stable snapshot and closes collapsed groups matching a known AI name or exact AI hostname.
- The snapshot is retried up to twice after a 250 ms post-settlement delay; an unstable or rejected startup snapshot closes nothing.
- Groups created or populated after startup are tracked. Removing their final tab reconciles their record without broad cleanup.
- Before removing a candidate, the extension rechecks its current collapsed state, tabs, AI eligibility, and protection record.
- Groups that do not look AI-managed are left alone.
- Right-click any tab in a group and choose **Protect this tab group from automatic cleanup** to protect its normalized title and canonical tab URLs. Protection survives browser restarts; identical title/URL groups intentionally share protection.

The built-in detector recognizes the whole title tokens Claude, ChatGPT, OpenAI, Gemini, Copilot, Perplexity, Anthropic, and Artifacts, plus exact hostnames for Claude, ChatGPT, OpenAI, Gemini, Copilot, and Perplexity. Subdomains and lookalike hostnames are not matched.

## Install locally

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select this directory.
