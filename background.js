const AI_GROUP_PATTERN = /claude|chatgpt|openai|gemini|copilot|perplexity|artifacts|anthropic/i;
const PROTECTED_GROUPS_KEY = 'protectedGroupNames';
const TRACKED_GROUPS_KEY = 'trackedGroups';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll().then(() => chrome.contextMenus.create({
    id: 'protect-tab-group',
    title: 'Protect this tab group from automatic cleanup',
    contexts: ['tab']
  })).catch(() => {});
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== 'protect-tab-group' || !tab || tab.groupId < 0) {
    return;
  }
  try {
    const group = await chrome.tabGroups.get(tab.groupId);
    const settings = await chrome.storage.local.get({ [PROTECTED_GROUPS_KEY]: [] });
    const protectedNames = new Set(settings[PROTECTED_GROUPS_KEY]);
    protectedNames.add(groupSignature(group));
    await chrome.storage.local.set({ [PROTECTED_GROUPS_KEY]: [...protectedNames] });
  } catch (_) {
    // The group may disappear between opening and using the menu.
  }
});

// onStartup runs once for a browser restart. Groups made after this snapshot
// are deliberately excluded from startup cleanup (including groups in a new window).
chrome.runtime.onStartup.addListener(() => {
  void cleanStartupGroups();
});

chrome.tabGroups.onCreated.addListener((group) => { void trackGroup(group); });
chrome.tabGroups.onUpdated.addListener((group) => { void trackGroup(group); });
chrome.tabs.onCreated.addListener((tab) => { void trackTabGroup(tab.groupId); });
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url || tab.groupId >= 0) void trackTabGroup(tab.groupId);
});
chrome.tabs.onAttached.addListener((tabId, attachInfo) => { void trackTabGroup(attachInfo.newGroupId); });
chrome.tabs.onRemoved.addListener(() => { void cleanEmptyTrackedGroups(); });

async function cleanStartupGroups() {
  const groups = await chrome.tabGroups.query({});
  const startupGroupIds = new Set(groups.map((group) => group.id));

  for (const group of groups) {
    await trackGroup(group);
    if (group.collapsed && await isCleanupCandidate(group)) await closeGroup(group.id);
  }
  await cleanEmptyTrackedGroups(startupGroupIds);
}

async function cleanEmptyTrackedGroups(startupGroupIds = null) {
  const stored = await chrome.storage.local.get({ [TRACKED_GROUPS_KEY]: {} });
  const tracked = stored[TRACKED_GROUPS_KEY];
  const groups = await chrome.tabGroups.query({});
  const liveIds = new Set(groups.map((group) => String(group.id)));
  const groupsById = new Map(groups.map((group) => [String(group.id), group]));
  const remaining = {};

  for (const [id, record] of Object.entries(tracked)) {
    if (!liveIds.has(id)) continue;
    if (startupGroupIds && !startupGroupIds.has(Number(id))) {
      remaining[id] = record;
      continue;
    }
    const tabs = await chrome.tabs.query({ groupId: Number(id) });
    if (tabs.length === 0 && record.managed && record.hadTabs && !await isProtectedSignature(record.signature)) {
      await closeEmptyGroup(groupsById.get(id));
      continue;
    }
    remaining[id] = { ...record, hadTabs: record.hadTabs || tabs.length > 0 };
  }
  await chrome.storage.local.set({ [TRACKED_GROUPS_KEY]: remaining });
}

async function trackTabGroup(groupId) {
  if (groupId < 0) return;
  try { await trackGroup(await chrome.tabGroups.get(groupId)); } catch (_) {}
}

async function trackGroup(group) {
  const tabs = await chrome.tabs.query({ groupId: group.id });
  const managed = await isManagedGroup(group, tabs);
  const stored = await chrome.storage.local.get({ [TRACKED_GROUPS_KEY]: {} });
  const previous = stored[TRACKED_GROUPS_KEY][String(group.id)];
  stored[TRACKED_GROUPS_KEY][String(group.id)] = {
    signature: groupSignature(group),
    hadTabs: Boolean(previous?.hadTabs || tabs.length),
    managed
  };
  await chrome.storage.local.set(stored);
}

async function isCleanupCandidate(group) {
  return !await isProtectedSignature(groupSignature(group)) && await isManagedGroup(group);
}

async function isProtectedSignature(signature) {
  const settings = await chrome.storage.local.get({ [PROTECTED_GROUPS_KEY]: [] });
  return settings[PROTECTED_GROUPS_KEY].includes(signature);
}

async function isManagedGroup(group, knownTabs = null) {
  // A URL alone is not evidence of AI ownership: people commonly group AI
  // tabs manually. Only an AI-specific group title opts into automation.
  return AI_GROUP_PATTERN.test(group.title || '');
}

async function closeGroup(groupId) {
  const tabs = await chrome.tabs.query({ groupId });
  if (tabs.length > 0) await chrome.tabs.remove(tabs.map((tab) => tab.id));
}

async function closeEmptyGroup(group) {
  if (!group) return;
  // Chrome has no tabs/groups remove API. Briefly add a tab to the group so
  // removing it gives Chrome the normal "last tab in group" cleanup path.
  try {
    const tab = await chrome.tabs.create({ windowId: group.windowId, active: false });
    await chrome.tabs.group({ tabIds: [tab.id], groupId: group.id });
    await chrome.tabs.remove(tab.id);
  } catch (_) {
    // The group may already have disappeared or the window may be closing.
  }
}

function groupSignature(group) {
  return (group.title || '').trim().toLocaleLowerCase();
}
