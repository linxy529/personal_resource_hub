<template>
  <nav aria-label="Filter by category">
    <p id="category-nav-label" class="mb-3 text-xs uppercase tracking-[0.35em] text-dusk/50">
      Categories
    </p>
    <ul class="space-y-1.5 xs:space-y-2" aria-labelledby="category-nav-label">
      <li v-for="category in categories" :key="category">
        <button
          type="button"
          class="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-white xs:py-3"
          :class="
            category === activeCategory
              ? 'bg-ink text-sand'
              : 'bg-sand/70 text-ink hover:bg-clay/60 active:bg-clay/80'
          "
          :aria-pressed="category === activeCategory ? 'true' : 'false'"
          @click="emit('select', category)"
        >
          <span>{{ category }}</span>
          <span class="text-xs opacity-70" aria-hidden="true">›</span>
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  categories: readonly string[]
  activeCategory: string
}>()

const emit = defineEmits<{
  select: [category: string]
}>()
</script>
