/** Runtime guard for values persisted under `hub-category`. */
export function isPersistedCategoryString(parsed: unknown): parsed is string {
  return typeof parsed === 'string' && parsed.length > 0 && parsed.length <= 256
}
