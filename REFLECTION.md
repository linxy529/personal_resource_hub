# Reflection

See also: `docs/CHANGES-search-empty-state.md`, `docs/CHANGES-local-storage-serialization.md`, `docs/CHANGES-types-and-responsive.md`.

---

## Bug Fixes

Issues addressed or mitigated during development; aligned with `docs/` where noted, with additions for the current codebase.

### 1. Category sidebar changes did not update the list (reactivity)

- **Symptom:** The active category was effectively captured once during `setup` (like a constant), so `filteredResources` did not update when the sidebar selection changed.
- **Fix:** `filteredResources` is a `computed` that reads `activeCategory` (and `query`, etc.) so the derived list recomputes when the category or search changes. Details: *Category filtering (bug fix)* in `docs/CHANGES-search-empty-state.md`.

### 2. Corrupt or invalid `hub-category` in `localStorage`

- **Symptom:** Invalid JSON, non-string parsed values, empty strings, or storage errors could throw or leave the UI in a bad state.
- **Fix:** `useLocalStorage` wraps reads/writes in try/catch and degrades when `getItem`/`setItem` fails; `hub-category` uses `validate: isPersistedCategoryString` (non-empty, bounded length). On failure the key is removed and the default category is used. Behavior matrix: `docs/CHANGES-local-storage-serialization.md`.

### 3. Search bar focus ring misaligned with content (visual / a11y)

- **Symptom:** `rounded-full` on the wrapper and input produced a pill-shaped focus ring that did not cleanly wrap the “Search” label and input text.
- **Fix:** Rectangular radii on the container (e.g. `rounded-xl`) and a smaller radius on the input (e.g. `rounded-lg`); move the focus ring from the input’s `focus-visible` to the outer `label` using **`focus-within`**, so one rectangular outline wraps the whole control.

### 4. Duplicate in-memory vs persisted category state (risk of drift)

- **Risk:** Updating only `persistedCategory` or only `activeCategory` could desynchronize the UI and `localStorage`.
- **Fix:** Use the `storedValue` ref from `useLocalStorage` as the single `activeCategory`; category selection and the `watchEffect` fallback write one ref only; persistence remains handled by the composable’s `watch`. This replaces the earlier dual-`ref` pattern and reduces the chance of future inconsistencies.

---

## Performance Improvements

### Approach

1. **`computed` for derived state** — `normalizedQuery`, `hasActiveFilters`, `filteredResources`, and `categories` recalculate only when their dependencies change, matching Vue 3’s recommended data flow (`docs/CHANGES-search-empty-state.md`, `docs/CHANGES-types-and-responsive.md`).

2. **Filter order: category first, then search** — Narrow by the active category, then run substring checks on title, description, and tags. Logically an intersection; when a specific category is selected, fewer irrelevant rows are string-matched.

3. **Pure helpers in `resourceFilters.ts`** — Easier to test and swap strategies; for the current mock list size, two passes (`filterByCategory` → `filterByNormalizedQuery`) are negligible.

4. **Centralized persistence writes** — Category is a scalar string; `JSON.stringify` / `setItem` live in `useLocalStorage`. On write failure the code warns and keeps the in-memory ref updated so the UI stays usable.

### Tradeoffs

| Topic | Notes |
|------|------|
| **Two filter passes vs one loop** | Two small pure functions stay readable and testable; merging into one pass would micro-optimize for tiny lists without clear benefit today. |
| **`return [...items]` when filters are no-ops** | The current helpers shallow-copy when “all categories” or empty query; returning the original array reference would avoid allocations but requires treating results as read-only. Optional follow-up (see prior “option A” discussion). |
| **`watch(..., { deep: true })` in `useLocalStorage`** | Not required for scalar strings; a single implementation for all `T` keeps the composable simple; cost for one string key is trivial. |
| **Typecheck / lint** | `vue-tsc`, ESLint, etc. improve correctness and CI confidence; they are not runtime frame-rate optimizations. |

### Summary

Readability, maintainability, and correctness (reactive filtering, validated persistence, single category source of truth) take priority over micro-optimizations on small datasets. Further performance work would likely start with avoiding redundant array copies when no filters apply, then virtualizing the grid if the list grows large.
