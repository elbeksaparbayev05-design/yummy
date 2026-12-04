import { motion, type HTMLMotionProps } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import type { ReactNode } from 'react'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-[22px] font-bold tracking-tight text-ink ${className}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden>
        <circle cx="20" cy="20" r="19" fill="#FFB800" />
        <path d="M9 18h22a11 11 0 0 1-22 0z" fill="#111" />
        <path d="M14 13c0-2.4 2.4-2.4 2.4-4.8M20 13c0-2.4 2.4-2.4 2.4-4.8M26 13c0-2.4 2.4-2.4 2.4-4.8" stroke="#111" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
      Yummy<span className="text-brand">.</span>
    </span>
  )
}

export function SectionHeader({ title, onViewAll, id }: { title: string; onViewAll?: () => void; id?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
      <h2 id={id} className="text-xl font-semibold tracking-tight text-ink sm:text-[26px]">
        {title}
      </h2>
      {onViewAll && (
        <button
          type="button"
          onClick={onViewAll}
          className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          View All
          <span className="grid h-4 w-4 place-items-center rounded-full bg-brand text-white transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="h-2.5 w-2.5" strokeWidth={3} />
          </span>
        </button>
      )}
    </div>
  )
}

export function Stars({ value, size = 'sm' }: { value: number; size?: 'sm' | 'md' }) {
  const cls = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`${cls} ${i < Math.round(value) ? 'fill-brand text-brand' : 'fill-line text-line'}`} />
      ))}
    </span>
  )
}

type BtnProps = HTMLMotionProps<'button'> & { variant?: 'primary' | 'light' | 'dark'; children: ReactNode }

export function Button({ variant = 'primary', className = '', children, ...rest }: BtnProps) {
  const styles = {
    primary: 'bg-brand text-ink hover:bg-brand-2 shadow-[0_10px_24px_-10px_rgba(255,184,0,0.9)]',
    light: 'bg-white text-ink hover:bg-white/80 shadow-card',
    dark: 'bg-noir text-white hover:bg-ink',
  }[variant]
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      type="button"
      className={`inline-flex items-center justify-center gap-3 rounded-full font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
