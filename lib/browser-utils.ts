/**
 * Safely access localStorage, checking if window is defined first
 * @param key The localStorage key to get
 * @param defaultValue Default value if key doesn't exist or localStorage is not available
 */
export function getLocalStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") {
    return defaultValue
  }

  try {
    const item = localStorage.getItem(key)
    return item ? (JSON.parse(item) as T) : defaultValue
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error)
    return defaultValue
  }
}

/**
 * Safely set localStorage, checking if window is defined first
 * @param key The localStorage key to set
 * @param value The value to store
 */
export function setLocalStorage(key: string, value: any): void {
  if (typeof window === "undefined") {
    return
  }

  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Error setting localStorage key "${key}":`, error)
  }
}

