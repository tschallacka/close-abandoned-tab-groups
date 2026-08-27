# Close Abandoned Tab Groups

Chrome extension that cleans up abandoned AI tab groups.

## Behavior

- On a fresh browser start, collapsed groups matching a known AI name or AI site are closed.
- Groups created/updated by AI workflows are tracked; removing their final tab lets Chrome remove the group naturally.
- Groups that do not look AI-managed are left alone.
- Right-click any tab in a group and choose **Protect this tab group from automatic cleanup** to protect it. Protection is stored by group name and survives browser restarts.

The built-in detector recognizes Claude, ChatGPT/OpenAI, Gemini, Copilot, Perplexity, Anthropic, and Artifacts. Add more names or domains in `background.js` if an AI workflow uses a different label.

## Install locally

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select this directory.
