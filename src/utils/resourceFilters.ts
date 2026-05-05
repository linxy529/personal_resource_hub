import type { ResourceItem } from '../types/resource'
import type { AllResourcesCategory } from '../constants/category'

export function filterByCategory(
  items: readonly ResourceItem[],
  activeCategory: string,
  allCategory: AllResourcesCategory,
): ResourceItem[] {
  if (activeCategory === allCategory) {
    return [...items]
  }
  return items.filter((item) => item.tags.includes(activeCategory))
}

export function filterByNormalizedQuery(items: readonly ResourceItem[], q: string): ResourceItem[] {
  if (!q) {
    return [...items]
  }
  return items.filter((item) => {
    if (item.title.toLowerCase().includes(q)) {
      return true
    }
    if (item.description?.toLowerCase().includes(q)) {
      return true
    }
    return item.tags.some((tag) => tag.toLowerCase().includes(q))
  })
}
