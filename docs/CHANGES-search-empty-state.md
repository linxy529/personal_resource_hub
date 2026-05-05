# Changelog: Search, category filtering, and empty states

## Context

Wired the search box and category sidebar into the resource list, fixed category switching so the list updates, and added an empty state when there are no matches.

## Files touched

| File | Summary |
|------|---------|
| `src/App.vue` | Reactive category filtering in `filteredResources`; search via `query`; empty-state UI and `hasActiveFilters` |
| `src/types/resource.ts` | Added `tags`, optional `addedAt` to match mock data and `ResourceCard` |
| `src/components/SearchBar.vue` | Removed placeholder TODO; filtering stays in the parent |

## Behavior

### 1. Category filtering (bug fix)

- **Before:** A `currentCategory` value was captured once during `setup`, so it behaved like a constant and the list did not update when the sidebar changed.
- **After:** `filteredResources` reads `activeCategory` inside the `computed` so it recomputes when the category changes.

### 2. Search

- **Source:** `query`, two-way bound to `SearchBar` via `v-model`.
- **Normalization:** `trim` and lowercase to ignore leading/trailing spaces and case.
- **Fields matched:** title, optional description, each tag (substring match).
- **Interaction with categories:** Filter by the active category first (`All` skips this step), then apply the search on that subset (intersection).

### 3. Derived state

- `normalizedQuery`: `computed` shared by filtering and related logic.
- `hasActiveFilters`: `true` when the query is non-empty or the category is not `All`; drives empty-state copy.

### 4. Empty state

- When `filteredResources.length === 0`, the main area shows a dashed, centered placeholder instead of an empty grid.
- If `hasActiveFilters` is true, copy suggests changing search or category; otherwise a generic “shelf is empty” message (for a future truly empty dataset).

### 5. `ResourceItem` type

- Required `tags: string[]`, optional `addedAt?: string`, aligned with `mockData.ts` and `ResourceCard.vue` to reduce type/runtime drift.

## Data flow

```
resources → filter by activeCategory → filter by query → filteredResources → ResourceCard
                                                        ↘ length 0 → empty state
```

## Out of scope (unchanged)

- `Sidebar` / `ResourceCard` props and emit contracts.
- `useLocalStorage` category persistence.
- No router and no global store.
