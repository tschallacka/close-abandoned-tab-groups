const PROTECTED_GROUPS_KEY = 'protectedGroupNames';
const TRACKED_GROUPS_KEY = 'trackedGroups';
const PROTECTION_MENU_ID = 'protect-tab-group';
const RETRY_DELAY_MS = 250;

const AI_TITLE_TOKENS = new Set([
  'claude', 'chatgpt', 'openai', 'gemini', 'copilot',
  'perplexity', 'artifacts', 'anthropic'
]);
const AI_HOSTNAMES = new Set([
  'claude.ai', 'chatgpt.com', 'chat.openai.com',
  'gemini.google.com', 'copilot.microsoft.com', 'perplexity.ai'
]);

let startupGroupIds = null;
const tabGroupByTabId = new Map();
let storageTail = Promise.resolve();

function safeListener(operationName, handler) {
  return Promise.resolve()
    .then(handler)
    .catch((error) => {
      console.warn(operationName, String(error?.message || error));
    });
}

function enqueueStorage(_label, operation) {
  const run = storageTail.then(operation, operation);
  storageTail = run.catch(() => undefined);
  return run;
}

function emptyProtectedState() {
  return { version: 1, records: [] };
}

function emptyTrackedState() {
  return { version: 1, groups: {} };
}

function isString(value) {
  return typeof value === 'string';
}

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function normalizeProtectedState(value) {
  if (!value || value.version !== 1 || !Array.isArray(value.records)) {
    return emptyProtectedState();
  }
  const records = value.records.filter((record) => (
    record && typeof record === 'object' &&
    isString(record.title) && isString(record.fingerprint) &&
    isFiniteNumber(record.protectedAt)
  )).map((record) => ({
    title: record.title,
    fingerprint: record.fingerprint,
    protectedAt: record.protectedAt
  }));
  return records.length === value.records.length ? { version: 1, records } : emptyProtectedState();
}

function normalizeTrackedState(value) {
  if (!value || value.version !== 1 || !value.groups || typeof value.groups !== 'object' || Array.isArray(value.groups)) {
    return emptyTrackedState();
  }
  const groups = {};
  for (const [id, record] of Object.entries(value.groups)) {
    if (!/^\d+$/.test(id) || !record || typeof record !== 'object' ||
      !isString(record.title) || !isString(record.fingerprint) || !isFiniteNumber(record.createdAt)) {
      return emptyTrackedState();
    }
    groups[id] = {
      title: record.title,
      fingerprint: record.fingerprint,
      createdAt: record.createdAt
    };
  }
  return { version: 1, groups };
}

async function readProtectedStateRaw() {
  const result = await chrome.storage.local.get(PROTECTED_GROUPS_KEY);
  const original = result[PROTECTED_GROUPS_KEY];
  const state = normalizeProtectedState(original);
  if (!original || state.version !== original.version || state.records.length !== original.records?.length) {
    await chrome.storage.local.set({ [PROTECTED_GROUPS_KEY]: state });
  }
  return state;
}

async function readTrackedStateRaw() {
  const result = await chrome.storage.local.get(TRACKED_GROUPS_KEY);
  const original = result[TRACKED_GROUPS_KEY];
  const state = normalizeTrackedState(original);
  if (!original || state.version !== original.version || Object.keys(state.groups).length !== Object.keys(original.groups || {}).length) {
    await chrome.storage.local.set({ [TRACKED_GROUPS_KEY]: state });
  }
  return state;
}

function normalizedTitle(title) {
  return String(title || '').trim().toLocaleLowerCase();
}

function titleTokens(title) {
  return normalizedTitle(title).split(/[^a-z0-9]+/).filter(Boolean);
}

function canonicalUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    url.protocol = url.protocol.toLowerCase();
    url.hostname = url.hostname.toLowerCase();
    url.hash = '';
    if ((url.protocol === 'http:' && url.port === '80') || (url.protocol === 'https:' && url.port === '443')) {
      url.port = '';
    }
    return url.toString();
  } catch {
    return null;
  }
}

function tabUrlFingerprint(tabs) {
  const urls = [];
  for (const tab of tabs) {
    const canonical = canonicalUrl(tab.url);
    if (canonical === null) return null;
    urls.push(canonical);
  }
  return urls.sort().join('\n');
}

function groupRecord(group, tabs, createdAt = Date.now()) {
  const fingerprint = tabUrlFingerprint(tabs);
  if (fingerprint === null || tabs.length === 0) return null;
  return { title: normalizedTitle(group.title), fingerprint, createdAt };
}

function recordsMatch(left, right) {
  return Boolean(left && right && left.title === right.title && left.fingerprint === right.fingerprint);
}

function isManagedGroup(group, tabs) {
  if (titleTokens(group.title).some((token) => AI_TITLE_TOKENS.has(token))) return true;
  return tabs.some((tab) => {
    try {
      return AI_HOSTNAMES.has(new URL(tab.url).hostname.toLowerCase());
    } catch {
      return false;
    }
  });
}

function sameGroupState(left, right) {
  if (left.length !== right.length) return false;
  return left.every((group, index) => (
    group.id === right[index].id &&
    Boolean(group.collapsed) === Boolean(right[index].collapsed) &&
    String(group.title || '') === String(right[index].title || '')
  ));
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function snapshotAttempt() {
  const firstGroups = await chrome.tabGroups.query({});
  const tabResults = await Promise.allSettled(
    firstGroups.map((group) => chrome.tabs.query({ groupId: group.id }))
  );
  if (tabResults.some((result) => result.status === 'rejected')) return null;
  const secondGroups = await chrome.tabGroups.query({});
  if (!sameGroupState(firstGroups, secondGroups)) return null;

  const groups = firstGroups.map((group) => Object.freeze({
    id: group.id,
    collapsed: Boolean(group.collapsed),
    title: String(group.title || '')
  }));
  const tabsByGroup = {};
  firstGroups.forEach((group, index) => {
    tabsByGroup[group.id] = Object.freeze([...(tabResults[index].value || [])]);
  });
  return Object.freeze({
    groups: Object.freeze(groups),
    tabsByGroup: Object.freeze(tabsByGroup)
  });
}

async function snapshotWithRetry() {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    let snapshot = null;
    try {
      snapshot = await snapshotAttempt();
    } catch {
      snapshot = null;
    }
    if (snapshot) return { status: 'success', snapshot };
    if (attempt < 3) await delay(RETRY_DELAY_MS);
  }
  return { status: 'failed', reason: 'unstable-or-rejected' };
}

async function startupCleanup() {
  const result = await snapshotWithRetry();
  if (result.status !== 'success') return result;

  startupGroupIds = new Set(result.snapshot.groups.map((group) => group.id));
  tabGroupByTabId.clear();
  for (const tabs of Object.values(result.snapshot.tabsByGroup)) {
    for (const tab of tabs) {
      if (tab.groupId >= 0) tabGroupByTabId.set(tab.id, tab.groupId);
    }
  }

  const candidates = result.snapshot.groups.filter((group) => (
    group.collapsed && isManagedGroup(group, result.snapshot.tabsByGroup[group.id] || [])
  ));
  for (const group of candidates) await closeGroupIfStillEligible(group.id);
  return result;
}

async function closeGroupIfStillEligible(groupId) {
  return enqueueStorage('startup.close-group', async () => {
    const group = await chrome.tabGroups.get(groupId);
    const tabs = await chrome.tabs.query({ groupId });
    if (!group.collapsed || tabs.length === 0 || !isManagedGroup(group, tabs)) return false;

    const protectedState = await chrome.storage.local.get(PROTECTED_GROUPS_KEY);
    const protections = normalizeProtectedState(protectedState[PROTECTED_GROUPS_KEY]);
    const current = groupRecord(group, tabs);
    if (!current || protections.records.some((record) => recordsMatch(record, current))) return false;
    await chrome.tabs.remove(tabs.map((tab) => tab.id));
    return true;
  });
}

async function trackGroup(group) {
  if (!startupGroupIds || startupGroupIds.has(group.id)) return;
  const tabs = await chrome.tabs.query({ groupId: group.id });
  const record = isManagedGroup(group, tabs) ? groupRecord(group, tabs) : null;
  return enqueueStorage('group.updated.track', async () => {
    const state = await readTrackedStateRaw();
    if (!record) delete state.groups[String(group.id)];
    else state.groups[String(group.id)] = {
      ...record,
      createdAt: state.groups[String(group.id)]?.createdAt || record.createdAt
    };
    await chrome.storage.local.set({ [TRACKED_GROUPS_KEY]: state });
  });
}

function isMissingGroupError(error) {
  return /no such|not found|invalid group|tab group/i.test(String(error?.message || error));
}

async function reconcileRemovedTab(tabId) {
  const groupId = tabGroupByTabId.get(tabId);
  tabGroupByTabId.delete(tabId);
  if (groupId === undefined) return;

  let remainingTabs;
  try {
    remainingTabs = await chrome.tabs.query({ groupId });
  } catch (error) {
    if (!isMissingGroupError(error)) throw error;
    remainingTabs = [];
  }
  if (remainingTabs.length > 0) return;

  return enqueueStorage('tab.removed.reconcile', async () => {
    const state = await readTrackedStateRaw();
    delete state.groups[String(groupId)];
    await chrome.storage.local.set({ [TRACKED_GROUPS_KEY]: state });
  });
}

async function protectGroup(tab) {
  if (!tab || tab.groupId < 0) return;
  const group = await chrome.tabGroups.get(tab.groupId);
  const tabs = await chrome.tabs.query({ groupId: tab.groupId });
  const record = groupRecord(group, tabs);
  if (!record) return;
  return enqueueStorage('protection.storage-write', async () => {
    const state = await readProtectedStateRaw();
    if (!state.records.some((existing) => recordsMatch(existing, record))) {
      state.records.push({ ...record, protectedAt: Date.now() });
      await chrome.storage.local.set({ [PROTECTED_GROUPS_KEY]: state });
    }
  });
}

chrome.runtime.onInstalled.addListener(() => safeListener('installed.contextMenus.create', async () => {
  await chrome.contextMenus.create({
    id: PROTECTION_MENU_ID,
    title: 'Protect this tab group from automatic cleanup',
    contexts: ['tab']
  });
}));

chrome.runtime.onStartup.addListener(() => safeListener('startup.snapshot', startupCleanup));
chrome.tabGroups.onCreated.addListener((group) => safeListener('group.created.track', () => trackGroup(group)));
chrome.tabGroups.onUpdated.addListener((group) => safeListener('group.updated.track', () => trackGroup(group)));
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => safeListener('group.updated.track', async () => {
  if (tab.groupId >= 0) tabGroupByTabId.set(tabId, tab.groupId);
  if (tab.groupId >= 0 && (changeInfo.url !== undefined || changeInfo.status === 'complete')) {
    const group = await chrome.tabGroups.get(tab.groupId);
    await trackGroup(group);
  }
}));
chrome.tabs.onRemoved.addListener((tabId) => safeListener('tab.removed.reconcile', () => reconcileRemovedTab(tabId)));
chrome.contextMenus.onClicked.addListener((info, tab) => safeListener('protection.group-get', () => {
  if (info.menuItemId === PROTECTION_MENU_ID) return protectGroup(tab);
}));
