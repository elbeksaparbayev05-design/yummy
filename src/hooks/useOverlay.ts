import { useEffect, useRef, type RefObject } from 'react'

let locks = 0
const stack: symbol[] = []
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'

/** Scroll lock, Escape-to-close and focus trap; only the top-most open dialog reacts to keys. */
export function useDialog(ref: RefObject<HTMLElement | null>, active: boolean, onClose: () => void) {
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  })

  useEffect(() => {
    if (!active) return
    const id = Symbol('dialog')
    stack.push(id)
    locks++
    document.body.style.overflow = 'hidden'
    const opener = document.activeElement as HTMLElement | null
    const isTop = () => stack[stack.length - 1] === id
    const focusables = () => [...(ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter((n) => n.getClientRects().length > 0)

    const raf = requestAnimationFrame(() => {
      const el = ref.current
      if (el && !el.contains(document.activeElement)) el.focus({ preventScroll: true })
    })

    const onKey = (e: KeyboardEvent) => {
      if (!isTop()) return
      if (e.key === 'Escape') {
        e.preventDefault()
        closeRef.current()
        return
      }
      if (e.key !== 'Tab' || !ref.current) return
      const items = focusables()
      const cur = document.activeElement
      if (!items.length) return e.preventDefault()
      const first = items[0]
      const last = items[items.length - 1]
      if (cur === ref.current || !ref.current.contains(cur)) {
        e.preventDefault()
        ;(e.shiftKey ? last : first).focus()
      } else if (e.shiftKey && cur === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && cur === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKey)
      stack.splice(stack.indexOf(id), 1)
      if (--locks === 0) document.body.style.overflow = ''
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [active, ref])
}
