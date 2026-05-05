import { ref, watch, type Ref } from 'vue'

function getStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null
  }
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function safeGetItem(key: string): string | null {
  const storage = getStorage()
  if (!storage) {
    return null
  }
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function safeSetItem(key: string, value: string): boolean {
  const storage = getStorage()
  if (!storage) {
    return false
  }
  try {
    storage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

function safeRemoveItem(key: string): void {
  const storage = getStorage()
  if (!storage) {
    return
  }
  try {
    storage.removeItem(key)
  } catch {
    /* ignore */
  }
}

export type UseLocalStorageOptions<T> = {
  /** When set, parsed JSON must pass or the key is cleared and initialValue is kept. */
  validate?: (parsed: unknown) => parsed is T
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: UseLocalStorageOptions<T> & { validate: (parsed: unknown) => parsed is T },
): { storedValue: Ref<T> }
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options?: UseLocalStorageOptions<T>,
): { storedValue: Ref<T> }
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options?: UseLocalStorageOptions<T>,
): { storedValue: Ref<T> } {
  const validate = options?.validate
  const storedValue = ref(initialValue) as Ref<T>

  const raw = safeGetItem(key)
  if (raw !== null && raw !== '') {
    try {
      const parsed: unknown = JSON.parse(raw)
      if (validate) {
        if (validate(parsed)) {
          storedValue.value = parsed
        } else {
          safeRemoveItem(key)
        }
      } else {
        storedValue.value = parsed as T
      }
    } catch {
      safeRemoveItem(key)
    }
  }

  watch(
    storedValue,
    (value) => {
      try {
        const serialized = JSON.stringify(value)
        if (!safeSetItem(key, serialized)) {
          console.warn('localStorage setItem failed', key)
        }
      } catch (error: unknown) {
        console.warn('localStorage serialization failed', key, error)
      }
    },
    { deep: true },
  )

  return { storedValue }
}
