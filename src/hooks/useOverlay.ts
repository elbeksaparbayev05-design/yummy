import { useEffect } from 'react'

let locks = 0

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    locks++
    document.body.style.overflow = 'hidden'
    return () => {
      locks--
      if (locks === 0) document.body.style.overflow = ''
    }
  }, [active])
}

export function useEscape(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [active, onClose])
}
