import { Clock3, Flame, Heart, Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { useShop } from '../context/ShopContext'
import { categories } from '../data/menu'
import { Modal } from './Modal'
import { money } from '../lib/format'
import { Stars } from './ui'

export function ProductModal() {
  const { activeDish: dish, closeDish, addToCart, isFavorite, toggleFavorite } = useShop()
  const [picked, setPicked] = useState({ id: '', qty: 1 })
  const qty = picked.id === dish?.id ? picked.qty : 1
  const setQty = (fn: (q: number) => number) => setPicked({ id: dish?.id ?? '', qty: fn(qty) })
  const close = () => {
    setPicked({ id: '', qty: 1 })
    closeDish()
  }

  return (
    <Modal open={!!dish} onClose={close} label={dish?.name ?? 'Dish details'} className="max-w-3xl" z="z-[62]">
      {dish && (
        <div className="grid md:grid-cols-2">
          <div className="grid place-items-center bg-[#F5F4F0] p-8 md:rounded-l-3xl">
            <img src={dish.image} alt={dish.name} className="aspect-square w-full max-w-[320px] object-contain drop-shadow-[0_18px_18px_rgba(0,0,0,0.2)]" />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <span className="w-fit rounded-full bg-brand-soft px-3 py-1 text-[11px] font-semibold tracking-wide text-ink uppercase">
              {categories.find((c) => c.id === dish.category)?.name}
            </span>
            <h2 className="mt-3 pr-10 text-2xl font-bold">{dish.name}</h2>
            <div className="mt-2 flex items-center gap-2 text-sm text-muted">
              <Stars value={dish.rating} /> {dish.rating} ({dish.reviews} reviews)
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">{dish.description}</p>
            <div className="mt-4 flex gap-4 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <Clock3 className="h-4 w-4 text-brand" /> {dish.prepTime}
              </span>
              <span className="flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-brand" /> {dish.calories} kcal
              </span>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-3xl font-bold">{money(dish.price)}</span>
              <div className="flex items-center gap-3 rounded-full bg-cream p-1">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-5 text-center font-semibold">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-9 w-9 place-items-center rounded-full bg-brand">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  addToCart(dish.id, qty)
                  close()
                }}
                className="flex-1 rounded-full bg-brand py-3.5 text-sm font-semibold transition hover:bg-brand-2"
              >
                Add to cart · {money(dish.price * qty)}
              </button>
              <button
                type="button"
                aria-pressed={isFavorite(dish.id)}
                aria-label={isFavorite(dish.id) ? 'Remove from favorites' : 'Add to favorites'}
                onClick={() => toggleFavorite(dish.id)}
                className="grid h-12 w-12 place-items-center rounded-full border border-line hover:bg-cream"
              >
                <Heart className={`h-5 w-5 ${isFavorite(dish.id) ? 'fill-[#FF4D4F] text-[#FF4D4F]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
