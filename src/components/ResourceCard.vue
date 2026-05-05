<template>
  <article
    class="fade-in group flex h-full flex-col justify-between rounded-2xl border border-dusk/10 bg-white p-4 shadow-sm transition-shadow hover:shadow-md focus-within:shadow-md focus-within:ring-2 focus-within:ring-moss/40 xs:p-5"
    :aria-labelledby="headingId"
  >
    <div>
      <div class="flex items-center justify-between gap-2">
        <p class="text-xs uppercase tracking-[0.3em] text-dusk/50">{{ addedAtLabel }}</p>
        <span class="shrink-0 rounded-full bg-ember/15 px-2 py-1 text-xs text-ember">Saved</span>
      </div>
      <h3 :id="headingId" class="mt-3 text-lg font-semibold leading-snug text-ink">
        {{ item.title }}
      </h3>
      <p class="mt-2 text-sm leading-relaxed text-dusk/80">
        {{ item.description || 'Curated resource for your learning backlog.' }}
      </p>
    </div>
    <ul class="mt-4 flex flex-wrap gap-2 p-0" aria-label="Tags">
      <li
        v-for="tag in item.tags"
        :key="tag"
        class="list-none rounded-full bg-sand px-3 py-1 text-xs text-dusk/70"
      >
        #{{ tag }}
      </li>
    </ul>
    <a
      class="mt-4 inline-flex min-h-[44px] items-center text-sm font-medium text-moss underline-offset-2 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-white group-hover:translate-x-1 motion-reduce:transform-none"
      :href="item.url"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${item.title} (opens in a new tab)`"
    >
      Open resource →
    </a>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ResourceItem } from '../types/resource'

const props = defineProps<{
  item: ResourceItem
}>()

const addedAtLabel = computed(() => props.item.addedAt ?? '—')

const headingId = computed(() => `resource-title-${props.item.id}`)
</script>
