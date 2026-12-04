import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useShop } from '../context/ShopContext'

export function Toasts() {
  const { toasts } = useShop()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="flex items-center gap-2 rounded-full bg-noir px-5 py-3 text-sm font-medium text-white shadow-float"
          >
            <CheckCircle2 className="h-4 w-4 text-brand" /> {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
