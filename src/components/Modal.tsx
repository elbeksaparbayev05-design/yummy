import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useRef, type ReactNode } from 'react'

import { useDialog } from '../hooks/useOverlay'

interface ModalProps {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
  className?: string
  z?: string
}

export function Modal({ open, onClose, label, children, className = 'max-w-lg', z = 'z-[60]' }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null)
  useDialog(ref, open, onClose)
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed inset-0 ${z} flex items-end justify-center bg-ink/40 backdrop-blur-[2px] sm:items-center sm:p-6`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={ref}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className={`relative max-h-[92dvh] outline-none w-full overflow-y-auto rounded-t-3xl bg-white shadow-float sm:rounded-3xl ${className}`}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-cream text-ink transition hover:bg-line"
            >
              <X className="h-4 w-4" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
