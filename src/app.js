let store = null;
const isTauri = !!window.__TAURI_INTERNALS__;
const NS_MAIN = "main";
const NS_EXTRA = "extra";

async function getStore() {
  if (!store && isTauri) {
    const { Store } = await import("@tauri-apps/plugin-store");
    store = await Store.load("handbook-data.json");
  }
  return store;
}

async function save(ns, key, value) {
  const fullKey = `${ns}_${key}`;
  if (isTauri) {
    const s = await getStore();
    await s.set(fullKey, value);
    await s.save();
  } else {
    localStorage.setItem(fullKey, JSON.stringify(value));
  }
}

async function load(ns, key, def = {}) {
  const fullKey = `${ns}_${key}`;
  if (isTauri) {
    const s = await getStore();
    const v = await s.get(fullKey);
    return v ?? def;
  } else {
    const raw = localStorage.getItem(fullKey);
    return raw ? JSON.parse(raw) : def;
  }
}

window.addEventListener("DOMContentLoaded", async () => {
  console.log("页面加载完成");
});
