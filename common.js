// common.js — общие штуки для index.html и users.html

// --- Supabase ---
const SUPABASE_URL = 'https://cjzevvwkhkcedamckcqw.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_28OpcYKH5gEBlHldOCf3jA_1WpFkNwd';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

// --- Ключи localStorage ---
const SESSION_CACHE_KEY = 'monencoll_session_cache';
const LOGGED_OUT_FLAG_KEY = 'monencoll_logged_out';
const COLLECTION_STORAGE_KEY = 'monencoll_collection_';
const PROFILE_PREFS_STORAGE_KEY = 'monencoll_profile_preferences_';
const BG_LIGHTNING_STORAGE_KEY = 'monencoll_bg_lightning_';

// --- Сессия из кэша ---
function readSessionFromCache() {
  try {
    const raw = localStorage.getItem(SESSION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.user?.id) return null;
    return { user: parsed.user };
  } catch { return null; }
}

function saveSessionToCache(session) {
  try {
    if (!session?.user) {
      localStorage.removeItem(SESSION_CACHE_KEY);
      return;
    }
    localStorage.setItem(SESSION_CACHE_KEY, JSON.stringify({
      user: { id: session.user.id, email: session.user.email },
      savedAt: Date.now()
    }));
  } catch {}
}

// --- Коллекция ---
function getCollection(userId) {
  if (!userId) return { stickers: [], events: [] };
  try {
    const raw = localStorage.getItem(COLLECTION_STORAGE_KEY + userId);
    return raw ? JSON.parse(raw) : { stickers: [], events: [] };
  } catch { return { stickers: [], events: [] }; }
}

// --- Настройки профиля ---
function getProfilePrefs(userId) {
  if (!userId) return {};
  try {
    return JSON.parse(localStorage.getItem(PROFILE_PREFS_STORAGE_KEY + userId) || 'null') || {};
  } catch { return {}; }
}

// --- Настройки фоновых молний ---
function getBgLightningPrefs(userId) {
  if (!userId) return {};
  try {
    return JSON.parse(localStorage.getItem(BG_LIGHTNING_STORAGE_KEY + userId) || 'null') || {};
  } catch { return {}; }
}