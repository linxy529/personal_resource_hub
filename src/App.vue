<template>
  <div class="page-px mx-auto min-h-screen max-w-[1600px] py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] xs:py-8 md:py-10">
    <a class="skip-link" href="#resource-shelf">Skip to resources</a>

    <header class="mb-6 flex flex-col gap-4 xs:mb-8 md:flex-row md:items-end md:justify-between md:gap-6">
      <div class="min-w-0 flex-1">
        <h1 class="text-2xl font-semibold tracking-tight text-ink xs:text-3xl md:text-4xl">
          Personal Resource Hub
        </h1>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-dusk/80 md:text-[15px]">
          A curated dashboard for articles, tools, and references. Keep it intentionally small,
          fast, and actionable.
        </p>
      </div>
      <div class="w-full shrink-0 xs:max-w-md md:w-auto md:max-w-sm">
        <SearchBar v-model="query" />
      </div>
    </header>

    <div class="relative grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,240px)_1fr] md:gap-6 lg:grid-cols-[minmax(0,260px)_1fr]">
      <aside
        class="rounded-2xl bg-white/70 p-3 shadow-card xs:p-4 md:min-h-0 md:self-start"
        aria-label="Category filters"
      >
        <Sidebar
          :categories="categories"
          :active-category="activeCategory"
          @select="handleCategorySelect"
        />
      </aside>

      <main
        id="resource-shelf"
        class="min-h-[50vh] rounded-2xl bg-white/80 p-4 shadow-card xs:p-5 sm:p-6 md:min-h-0"
        tabindex="-1"
        aria-labelledby="resource-shelf-heading"
      >
        <div class="mb-4 flex flex-col gap-2 xs:flex-row xs:items-start xs:justify-between sm:mb-5">
          <div>
            <h2 id="resource-shelf-heading" class="text-lg font-semibold text-ink sm:text-xl">
              Resource Shelf
            </h2>
            <p class="mt-1 text-sm text-dusk/70" aria-live="polite">
              {{ filteredResources.length }} items
            </p>
          </div>
          <p
            class="text-xs uppercase tracking-[0.25em] text-dusk/50 xs:text-end"
            aria-label="Active category"
          >
            {{ activeCategory }}
          </p>
        </div>

        <div
          v-if="filteredResources.length === 0"
          class="flex min-h-[min(50vh,280px)] flex-col items-center justify-center rounded-2xl border border-dashed border-dusk/20 bg-sand/30 px-4 py-10 text-center xs:px-6 xs:py-12"
          role="status"
        >
          <p class="text-base font-medium text-ink">No resources match your filters</p>
          <p class="mt-2 max-w-md text-sm text-dusk/70">
            <template v-if="hasActiveFilters">
              Try a different search term, pick another category, or clear the search box.
            </template>
            <template v-else>This shelf is empty.</template>
          </p>
        </div>
        <div
          v-else
          class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-6"
        >
          <ResourceCard v-for="item in filteredResources" :key="item.id" :item="item" />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import SearchBar from './components/SearchBar.vue'
import Sidebar from './components/Sidebar.vue'
import ResourceCard from './components/ResourceCard.vue'
import { ALL_RESOURCES_CATEGORY } from './constants/category'
import { mockResources } from './data/mockData'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { ResourceItem } from './types/resource'
import { filterByCategory, filterByNormalizedQuery } from './utils/resourceFilters'
import { isPersistedCategoryString } from './validation/storage'

const resources = ref<ResourceItem[]>(mockResources)
const query = ref('')

const { storedValue: activeCategory } = useLocalStorage<string>(
  'hub-category',
  ALL_RESOURCES_CATEGORY,
  { validate: isPersistedCategoryString },
)

const categories = computed(() => {
  const base = new Set<string>()
  resources.value.forEach((item) => item.tags.forEach((tag) => base.add(tag)))
  return [ALL_RESOURCES_CATEGORY, ...Array.from(base)]
})

const normalizedQuery = computed(() => query.value.trim().toLowerCase())

const hasActiveFilters = computed(
  () =>
    normalizedQuery.value.length > 0 || activeCategory.value !== ALL_RESOURCES_CATEGORY,
)

const filteredResources = computed(() => {
  const byCategory = filterByCategory(
    resources.value,
    activeCategory.value,
    ALL_RESOURCES_CATEGORY,
  )
  return filterByNormalizedQuery(byCategory, normalizedQuery.value)
})

const handleCategorySelect = (category: string) => {
  activeCategory.value = category
}

watchEffect(() => {
  if (!categories.value.includes(activeCategory.value)) {
    activeCategory.value = ALL_RESOURCES_CATEGORY
  }
})
</script>
