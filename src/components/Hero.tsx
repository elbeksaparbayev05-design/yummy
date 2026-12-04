import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Clock3, Flame, NotebookText, Store } from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { BasilLeaf, LimeSlice, Meatball, TomatoHalf } from './Decor'
import { Button } from './ui'

const stats = [
  { icon: Store, value: '500+', label: 'Restaurants' },
  { icon: Clock3, value: '30 mins', label: 'Fast Delivery' },
  { icon: BadgeCheck, value: '100%', label: 'Best Quality' },
]

const float = (delay: number, y = 10) => ({
  animate: { y: [0, -y, 0], rotate: [0, 6, 0] },
  transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' as const, delay },
})

export function Hero() {
  const { openMenu } = useShop()

  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      <HeroBackdrop />

      <div className="container-y relative grid items-center gap-10 pb-10 lg:min-h-[600px] lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 pt-8 lg:pt-0"
        >
          <h1 className="text-[46px] leading-[1.08] font-bold tracking-[-0.03em] text-ink sm:text-[64px] lg:text-[74px]">
            Good food,
            <br />
            good <span className="font-medium text-brand italic">mood</span>
          </h1>
          <p className="mt-5 max-w-[400px] text-[15px] leading-7 text-muted sm:text-base">
            Discover delicious meals from top restaurants delivered to your doorstep.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-4">
            <Button onClick={() => openMenu()} className="h-[50px] pr-2 pl-5 text-sm sm:h-[54px] sm:pl-7 sm:text-[15px]">
              Order Now
              <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink/80">
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </span>
            </Button>
            <Button variant="light" onClick={() => openMenu()} className="h-[50px] px-5 text-sm sm:h-[54px] sm:px-7 sm:text-[15px]">
              Explore Menu
              <NotebookText className="h-[18px] w-[18px]" />
            </Button>
          </div>

          <dl className="mt-10 grid max-w-[480px] grid-cols-3 gap-2 sm:gap-6">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-start gap-1.5 sm:gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <div>
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-[15px] font-bold text-ink sm:text-lg">{value}</dd>
                  <dd className="text-[10.5px] whitespace-nowrap text-muted sm:text-xs">{label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </motion.div>

        <div className="relative mx-auto aspect-square w-full max-w-[420px] sm:max-w-[520px] lg:absolute lg:top-[10px] lg:right-[-30px] lg:w-[500px] lg:max-w-none xl:-top-[20px] xl:right-[-10px] xl:w-[600px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-[4%] rounded-full bg-white shadow-[0_40px_80px_-30px_rgba(120,80,0,0.45)]"
          >
            <div className="absolute inset-[5%] rounded-full bg-gradient-to-br from-white to-[#F3F1EC] shadow-[inset_0_6px_18px_rgba(0,0,0,0.06)]" />
            <img
              src="/images/hero.webp"
              alt="Penne pasta in tomato sauce with parmesan and fresh basil"
              className="absolute inset-[10%] h-[80%] w-[80%] object-contain drop-shadow-[0_14px_18px_rgba(120,40,0,0.25)]"
              fetchPriority="high"
            />
          </motion.div>

          <motion.div {...float(0)} className="absolute top-[24%] left-[-4%] w-[9%]">
            <Meatball className="w-full drop-shadow-md" />
          </motion.div>
          <motion.div {...float(1.2, 8)} className="absolute top-[14%] right-[-1%] w-[10%] lg:right-[6%]">
            <BasilLeaf className="w-full drop-shadow-md" />
          </motion.div>
          <motion.div {...float(0.6, 12)} className="absolute bottom-[22%] left-[-6%] w-[7%]">
            <LimeSlice className="w-full drop-shadow-md" />
          </motion.div>
          <motion.div {...float(2, 9)} className="absolute bottom-[10%] left-[2%] w-[11%]">
            <TomatoHalf className="w-full drop-shadow-lg" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute right-[2%] bottom-[2%] w-[190px] rounded-2xl bg-white p-4 shadow-float sm:right-[4%] sm:bottom-[4%] sm:w-[220px] sm:p-5 lg:right-[8%] lg:bottom-[-2%]"
          >
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
              <Flame className="h-4 w-4 fill-[#FF6B2C] text-[#FF6B2C]" /> Hot Deal
            </p>
            <p className="mt-2 text-lg font-bold text-ink sm:text-xl">Get 20% OFF</p>
            <p className="text-xs text-muted">On your first order</p>
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => openMenu()}
              className="mt-3 rounded-full bg-brand px-5 py-2 text-xs font-semibold text-ink transition hover:bg-brand-2"
            >
              Order Now
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function HeroBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute top-0 right-0 h-[560px] w-full sm:h-[760px] lg:h-[700px] lg:w-[62%]"
      viewBox="0 0 800 700"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="hb-main" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#FFB800" />
          <stop offset="1" stopColor="#FFC928" />
        </linearGradient>
        <linearGradient id="hb-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD24D" stopOpacity="0" />
          <stop offset=".35" stopColor="#FFC928" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFB800" />
        </linearGradient>
      </defs>
      <path d="M40 40 Q 210 380 300 700 L 400 700 Q 290 360 120 30 Z" fill="#EFEDE6" opacity=".7" />
      <path d="M800 0 L 800 520 Q 720 300 600 0 Z" fill="url(#hb-top)" />
      <path d="M300 700 Q 560 420 800 120 L 800 700 Z" fill="url(#hb-main)" />
    </svg>
  )
}
