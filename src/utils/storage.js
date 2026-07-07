// Small helper around localStorage so components don't repeat this logic.
//
// IMPORTANT: this is a TEMPORARY stand-in for a real backend.
// Data saved here only lives in ONE browser, on ONE device - it is not
// shared between you and a customer, and it disappears if someone clears
// their browser data. It's enough to demo the admin workflow and to make
// your own edits stick between visits while you build the real backend.
//
// When the Python + SQLite (or Postgres) API is ready, you'll replace
// loadData/saveData with real fetch() calls, and you can delete this file.

export function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch (err) {
    console.error(`Failed to load "${key}" from storage`, err)
    return fallback
  }
}

export function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.error(`Failed to save "${key}" to storage`, err)
  }
}
