import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Plus, Star } from 'lucide-react'
import { useShop } from '../context/ShopContext'
import type { Dish } from '../data/menu'
import { money } from '../lib/format'

export function DishCard({ dish }: { dish: Dish }) {
  const { addToCart, isFavorite, toggleFavorite, openDish } = useShop()
  const fav = isFavorite(dish.id)

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group flex h-full flex-col rounded-2xl bg-white p-3 shadow-card transition-shadow hover:shadow-float sm:p-4"
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => openDish(dish.id)}
          className="block aspect-[1.2/1] w-full overflow-hidden rounded-xl bg-[#F5F4F0]"
          aria-label={`View details for ${dish.name}`}
        >
          <img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            className="h-full w-full object-contain p-3 drop-shadow-[0_12px_12px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:scale-[1.06]"
          />
        </button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          onClick={() => toggleFavorite(dish.id)}
          aria-pressed={fav}
          aria-label={fav ? `Remove ${dish.name} from favorites` : `Add ${dish.name} to favorites`}
          className="absolute top-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:bg-white"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={fav ? 'on' : 'off'}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.3, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            >
              <Heart className={`h-4 w-4 ${fav ? 'fill-[#FF4D4F] text-[#FF4D4F]' : 'text-ink'}`} />
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      <button type="button" onClick={() => openDish(dish.id)} className="mt-4 text-left">
        <h3 className="line-clamp-1 text-[14px] font-medium text-ink sm:text-[15px]">{dish.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted">
          <Star className="h-3.5 w-3.5 fill-brand text-brand" />
          <span className="font-medium text-ink/70">{dish.rating}</span>({dish.reviews})
        </p>
      </button>

      <div className="mt-auto flex items-center justify-between pt-3">
        <span className="text-lg font-bold text-ink sm:text-xl">{money(dish.price)}</span>
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => addToCart(dish.id)}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand py-1.5 pr-4 pl-1.5 text-[13px] font-semibold text-ink transition hover:bg-brand-2"
          aria-label={`Add ${dish.name} to cart`}
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white/80">
            <Plus className="h-3 w-3" strokeWidth={3} />
          </span>
          Add
        </motion.button>
      </div>
    </motion.article>
  )
}
