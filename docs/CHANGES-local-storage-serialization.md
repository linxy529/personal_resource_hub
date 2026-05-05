- **`length > 0`** — rejects empty string as a category token.
- **`length <= 256`** — bounds length to reduce abuse from oversized strings; normal tags and `'All'` stay well under this limit.
If validation fails, the composable **removes** `hub-category` and keeps **`'All'`** until the user selects a category again (which re-writes storage via the watch).
### 3.2 Interaction with existing logic
- `activeCategory` is still initialized from `persistedCategory.value` once at setup.
- `handleCategorySelect` still updates **both** `activeCategory` and `persistedCategory`.
- `watchEffect` that resets invalid categories against `categories` still runs; when it sets `'All'`, it also updates `persistedCategory`, which triggers a safe write through the same composable.
No changes were required to `Sidebar`, `SearchBar`, or `ResourceCard`.
---
## 4. Behavior matrix (quick reference)
| Condition | Result |
|-----------|--------|
| No `window` / storage throws on access | Read skipped; writes no-op or fail silently with warn |
| Bad JSON in key | Key removed; `initialValue` used |
| JSON parses to non-string (for this call site) | Validation fails; key removed |
| Valid string | Hydrated into `storedValue` |
| `setItem` fails (quota, etc.) | Warn; ref still updated in memory |
---
## 5. Scope of changes
| Area | Changed? |
|------|------------|
| `src/hooks/useLocalStorage.ts` | Yes — full implementation as above |
| `src/App.vue` | Yes — `validate` option for `hub-category` only |
| Other components / routes / stores | No |
---
## 6. Manual checks (optional)
1. Set `localStorage['hub-category']` to `123` or `{ }` — reload — category should fall back to **`All`** without errors.
2. Set invalid JSON — reload — same.
3. Pick a category — reload — selection should persist when storage works.
