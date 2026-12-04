import { motion } from 'framer-motion'
import { useShop } from '../context/ShopContext'
import { categories } from '../data/menu'
import { Reveal, SectionHeader } from './ui'

export function Categories() {
  const { openMenu } = useShop()
  return (
    <section id="categories" className="container-y relative pt-4 pb-10 sm:pb-14" aria-labelledby="categories-title">
      <Reveal>
        <SectionHeader id="categories-title" title="Categories" onViewAll={() => openMenu()} />
      </Reveal>
      <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6 lg:gap-[18px]">
        {categories.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.06} className="shrink-0 snap-start">
            <motion.button
              type="button"
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openMenu({ category: c.id })}
              className="group flex h-[170px] w-[136px] flex-col items-center justify-between rounded-2xl bg-white px-3 pt-4 pb-5 shadow-card transition-shadow hover:shadow-float sm:h-[210px] sm:w-full lg:h-[226px]"
              aria-label={`Browse ${c.name}`}
            >
              <span className="relative grid h-[100px] w-full place-items-center sm:h-[130px] lg:h-[140px]">
                <span className="absolute h-[78%] w-[70%] rounded-[46%_54%_60%_40%/50%_44%_56%_50%] bg-brand-soft blur-[2px] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 m-auto h-full w-[90%] object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.15)] transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="text-[14px] font-semibold text-ink sm:text-[15px]">{c.name}</span>
            </motion.button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
