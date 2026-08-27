# Step: 02-step-detection

## Ownership

- Goal: `01-core-lifecycle`
- Work unit: `W02`
- Type: `source`

## Change target

- File: `background.js`
- Primary symbol or file scope: `isManagedGroup()`
- Subscope: `N/A`

## Objective

§ 4.1
Classify only whole normalized title tokens claude/chatgpt/openai/gemini/copilot/perplexity/artifacts/anthropic or exact hostnames claude.ai/chatgpt.com/chat.openai.com/gemini.google.com/copilot.microsoft.com/perplexity.ai; reject subdomains and lookalikes.

## Instructions

§ 5.1
In background.js, normalize group titles by trimming, lowercasing, and splitting on non-alphanumeric boundaries. Accept only these whole title tokens: claude, chatgpt, openai, gemini, copilot, perplexity, artifacts, anthropic. Parse tab URLs with URL and accept only hostname equality with claude.ai, chatgpt.com, chat.openai.com, gemini.google.com, copilot.microsoft.com, or perplexity.ai; subdomains are rejected.

## Acceptance criteria

§ 6.1
A whole normalized title token or exact allowed hostname returns true; www hosts, subdomains, lookalike domains, arbitrary substrings, malformed URLs, and ordinary non-AI groups return false.

## Handoff

§ 7.1
W09 and W11 can rely on a conservative, inspectable detector.

## Atomicity check

- [x] This step owns exactly one inventory work unit.
- [x] No other file, symbol, test target, or verification flow changes here.
- [x] Any follow-on target has a separately named work unit and step.
