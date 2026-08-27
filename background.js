const AI_GROUP_PATTERN = /claude|chatgpt|openai|gemini|copilot|perplexity|artifacts|anthropic/i;
const AI_URL_PATTERN = /(^|\/\/)(claude\.ai|chatgpt\.com|chat\.openai\.com|gemini\.google\.com|copilot\.microsoft\.com|perplexity\.ai)(\/|$)/i;
const PROTECTED_GROUPS_KEY = 'protectedGroupNames';
const TRACKED_GROUPS_KEY = 'trackedGroups';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'protect-tab-group',
    title: 'Protect this tab group from automatic cleanup',
    contexts: ['tab']
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== 'protect-tab-group' || !tab || tab.groupId < 0) {
    return;
  }

  const group = await chrome.tabGroups.get(tab.groupId);
  const settings = await chrome.storage.local.get({ [PROTECTED_GROUPS_KEY]: [] });
  const names = new Set(settings[PROTECTED_GROUPS_KEY]);
  names.add(groupSignature(group));
  await chrome.storage.local.set({ [PROTECTED_GROUPS_KEY]: [...names] });
});

chrome.runtime.onStartup.addListener(() => {
  void cleanCollapsedStartupGroups();
});

chrome.tabGroups.onCreated.addListener((group) => {
  void trackGroup(group);
});

chrome.tabGroups.onUpdated.addListener((group) => {
  void trackGroup(group);
});

chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
  void cleanEmptyTrackedGroups(removeInfo.windowId);
});

async function cleanCollapsedStartupGroups() {
  const groups = await chrome.tabGroups.query({});
  await Promise.all(groups
    .filter((group) => group.collapsed)
    .map(async (group) => {
      if (await isCleanupCandidate(group)) {
        await closeGroup(group.id);
      }
    }));
}

async function cleanEmptyTrackedGroups(windowId) {
  const tracked = await chrome.storage.local.get({ [TRACKED_GROUPS_KEY]: {} });
  const groups = await chrome.tabGroups.query({ windowId });
  const liveIds = new Set(groups.map((group) => String(group.id)));
  const remaining = {};

  for (const [id, signature] of Object.entries(tracked[TRACKED_GROUPS_KEY])) {
    if (liveIds.has(id)) {
      remaining[id] = signature;
    }
  }

  await chrome.storage.local.set({ [TRACKED_GROUPS_KEY]: remaining });
}

async function trackGroup(group) {
  if (!(await isManagedGroup(group))) {
    return;
  }

  const tracked = await chrome.storage.local.get({ [TRACKED_GROUPS_KEY]: {} });
  tracked[TRACKED_GROUPS_KEY][String(group.id)] = groupSignature(group);
  await chrome.storage.local.set(tracked);
}

async function isCleanupCandidate(group) {
  const settings = await chrome.storage.local.get({ [PROTECTED_GROUPS_KEY]: [] });
  if (settings[PROTECTED_GROUPS_KEY].includes(groupSignature(group))) {
    return false;
  }

  return isManagedGroup(group);
}

async function isManagedGroup(group) {
  if (AI_GROUP_PATTERN.test(group.title || '')) {
    return true;
  }

  const tabs = await chrome.tabs.query({ groupId: group.id });
  return tabs.some((tab) => AI_URL_PATTERN.test(tab.url || ''));
}

async function closeGroup(groupId) {
  const tabs = await chrome.tabs.query({ groupId });
  if (tabs.length > 0) {
    await chrome.tabs.remove(tabs.map((tab) => tab.id));
  }
}

function groupSignature(group) {
  return (group.title || '').trim().toLocaleLowerCase();
}
