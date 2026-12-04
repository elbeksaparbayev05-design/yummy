import { useEffect, useRef, useState } from 'react'

export function useLocalStorage<T>(key: string, initial: T) {
  const initialRef = useRef(initial)
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage full or unavailable */
    }
  }, [key, value])

  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.storageArea !== localStorage || e.key !== key) return
      try {
        setValue(e.newValue ? (JSON.parse(e.newValue) as T) : initialRef.current)
      } catch {
        /* ignore malformed value */
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [key])

  return [value, setValue] as const
}
