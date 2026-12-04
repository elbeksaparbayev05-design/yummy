import { motion } from 'framer-motion'
import { ArrowRight, Sparkle } from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { Sparkles } from './Decor'
import { Reveal } from './ui'

export function PromoBanner() {
  const { openMenu, firstOrder } = useShop()
  return (
    <section id="offers" className="container-y py-8 sm:py-10" aria-label="Special offer">
      <Reveal>
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#FFB800] via-[#FFC20E] to-[#FFC928] px-6 pt-8 pb-0 sm:px-12 md:min-h-[250px] md:py-10 lg:px-20">
          <span className="pointer-events-none absolute -top-20 -left-16 h-56 w-56 rounded-full bg-white/10" />
          <span className="pointer-events-none absolute right-[30%] -bottom-24 h-60 w-60 rounded-full bg-white/10" />

          <div className="relative z-10 max-w-sm">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink sm:text-sm">
              <Sparkle className="h-4 w-4 fill-white text-white" /> Limited Time Offer
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.04)] sm:text-[44px]">Get 20% OFF</h2>
            <p className="mt-1 text-lg font-medium text-ink sm:text-xl">on your first order</p>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openMenu()}
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-noir py-3 pr-4 pl-6 text-sm font-semibold text-white transition hover:bg-ink"
            >
              Order Now <ArrowRight className="h-4 w-4" />
            </motion.button>
            <p className="mt-3 text-[11px] font-medium text-ink/60">
              {firstOrder ? 'Applied automatically at checkout.' : 'Already used on your first order — thanks for ordering!'}
            </p>
          </div>

          <div className="relative mt-4 h-[200px] md:absolute md:top-0 md:right-6 md:bottom-0 md:mt-0 md:h-auto md:w-[50%] lg:right-16 lg:w-[46%]">
            <Sparkles className="absolute top-[14%] left-[12%] w-12 -scale-x-100 text-white md:left-[6%]" />
            <Sparkles className="absolute top-[8%] right-[2%] w-10 rotate-12 text-white" />
            <motion.img
              src="/images/fries.webp"
              alt="Golden french fries"
              loading="lazy"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="absolute right-[24%] bottom-[30%] w-[36%] max-w-[190px] object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.25)] md:bottom-[34%]"
            />
            <motion.img
              src="/images/cola.webp"
              alt="Iced cola with lime"
              loading="lazy"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="absolute right-[2%] bottom-[6%] w-[28%] max-w-[150px] object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.25)]"
            />
            <motion.img
              src="/images/cat-burger.webp"
              alt="Beef burger with cheese and lettuce"
              loading="lazy"
              initial={{ y: 30, opacity: 0, rotate: -6 }}
              whileInView={{ y: 0, opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="absolute bottom-[2%] left-[6%] w-[54%] max-w-[300px] object-contain drop-shadow-[0_18px_18px_rgba(0,0,0,0.3)] md:left-[4%]"
            />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
