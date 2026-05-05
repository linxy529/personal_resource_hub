<template>
  <label
    class="flex min-h-[44px] w-full items-center gap-3 rounded-xl border border-dusk/15 bg-white/80 px-3 py-2 shadow-sm outline-none ring-offset-white focus-within:ring-2 focus-within:ring-moss focus-within:ring-offset-2 xs:px-4"
    for="resource-search"
  >
    <span class="shrink-0 text-xs uppercase tracking-[0.35em] text-dusk/50">Search</span>
    <input
      id="resource-search"
      v-model="modelValue"
      class="min-h-[44px] w-full min-w-0 flex-1 rounded-lg bg-transparent text-base leading-snug text-ink outline-none placeholder:text-dusk/50 sm:text-sm"
      type="search"
      name="q"
      autocomplete="off"
      enterkeyhint="search"
      placeholder="Search by title or tag"
    />
  </label>
</template>

<script setup lang="ts">
const modelValue = defineModel<string>({ required: true })
</script>
