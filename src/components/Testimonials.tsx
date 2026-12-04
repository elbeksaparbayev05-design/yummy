import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { testimonials } from '../data/menu'
import { QuoteMark } from './Decor'
import { Reveal, SectionHeader, Stars } from './ui'

const more = [
  { name: 'Daniel Kim', role: 'Software Engineer', text: 'Late-night cravings sorted in under 30 minutes. The burgers are unreal.', rating: 5 },
  { name: 'Aisha Rahman', role: 'Student', text: 'The first-order discount was a great surprise, and the pasta arrived piping hot.', rating: 5 },
  { name: 'Lucas Martin', role: 'Chef', text: 'As a chef I am picky — the ingredients are genuinely fresh. Impressed!', rating: 5 },
]

export function Testimonials() {
  const [showAll, setShowAll] = useState(false)
  const list = showAll ? [...testimonials, ...more.map((m) => ({ ...m, avatar: '' }))] : testimonials

  return (
    <section className="container-y py-8 sm:py-10" aria-labelledby="reviews-title">
      <Reveal>
        <SectionHeader id="reviews-title" title="What Our Customers Say" onViewAll={() => setShowAll((v) => !v)} />
      </Reveal>
      <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        <AnimatePresence initial={false}>
          {list.map((t, i) => (
            <motion.figure
              layout
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-card sm:p-7"
            >
              <QuoteMark className="h-5 w-6 text-brand" />
              <blockquote className="mt-4 text-[15px] leading-7 text-ink sm:text-base">{t.text}</blockquote>
              <p className="mt-2 text-[11px] text-muted/70">{t.role}</p>
              <figcaption className="mt-5 flex items-center gap-3">
                {t.avatar ? (
                  <img src={t.avatar} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover" />
                ) : (
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-sm font-bold text-ink">
                    {t.name
                      .split(' ')
                      .map((p) => p[0])
                      .join('')}
                  </span>
                )}
                <div>
                  <p className="text-[13px] font-semibold text-ink">{t.name}</p>
                  <Stars value={t.rating} />
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
