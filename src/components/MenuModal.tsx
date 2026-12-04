import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Search, SearchX, X } from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import { useShop } from '../context/ShopContext'
import { categories, dishes } from '../data/menu'
import { DishCard } from './DishCard'
import { useDialog } from '../hooks/useOverlay'

export function MenuModal() {
  const { menu, setMenu, closeMenu, favorites } = useShop()
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  useDialog(dialogRef, menu.open, closeMenu)

  useEffect(() => {
    if (menu.open) setTimeout(() => inputRef.current?.focus(), 250)
  }, [menu.open])

  const results = useMemo(() => {
    const q = menu.query.trim().toLowerCase()
    const stem = q.replace(/(es|s)$/, '')
    return dishes.filter(
      (d) =>
        (menu.category === 'all' || d.category === menu.category) &&
        (!menu.favoritesOnly || favorites.includes(d.id)) &&
        (!q || [d.name.toLowerCase(), d.description.toLowerCase(), d.category].some((t) => t.includes(q) || (stem.length > 2 && t.includes(stem)))),
    )
  }, [menu.query, menu.category, menu.favoritesOnly, favorites])

  const chip = (active: boolean) =>
    `shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition ${active ? 'bg-brand text-ink shadow-[0_8px_18px_-10px_rgba(255,184,0,1)]' : 'bg-white text-muted hover:text-ink'}`

  return (
    <AnimatePresence>
      {menu.open && (
        <motion.div
          className="fixed inset-0 z-[58] flex justify-center bg-ink/40 backdrop-blur-[2px] sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && closeMenu()}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="outline-none flex h-full w-full max-w-[1120px] flex-col overflow-hidden bg-cream shadow-float sm:rounded-3xl"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className="border-b border-line bg-cream px-4 pt-5 pb-4 sm:px-8 sm:pt-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold sm:text-2xl">{menu.favoritesOnly ? 'Your Favorites' : 'Our Menu'}</h2>
                <button type="button" onClick={closeMenu} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-card hover:bg-line">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <label className="mt-4 flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-card ring-2 ring-transparent focus-within:ring-brand/60">
                <Search className="h-4 w-4 text-muted" />
                <span className="sr-only">Search dishes</span>
                <input
                  ref={inputRef}
                  value={menu.query}
                  onChange={(e) => setMenu({ query: e.target.value })}
                  placeholder="Search burgers, pasta, desserts…"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                />
                {menu.query && (
                  <button type="button" onClick={() => setMenu({ query: '' })} aria-label="Clear search" className="text-muted hover:text-ink">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </label>
              <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                <button type="button" className={chip(menu.category === 'all')} onClick={() => setMenu({ category: 'all' })}>
                  All
                </button>
                {categories.map((c) => (
                  <button type="button" key={c.id} className={`${chip(menu.category === c.id)} flex items-center gap-2`} onClick={() => setMenu({ category: c.id })}>
                    <img src={c.image} alt="" className="h-5 w-5 object-contain" />
                    {c.name}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={menu.favoritesOnly}
                  className={`${chip(menu.favoritesOnly)} flex items-center gap-1.5`}
                  onClick={() => setMenu({ favoritesOnly: !menu.favoritesOnly })}
                >
                  <Heart className={`h-3.5 w-3.5 ${menu.favoritesOnly ? 'fill-ink' : ''}`} /> Favorites ({favorites.length})
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-8 sm:py-6">
              <p className="mb-4 text-xs text-muted" aria-live="polite">
                {results.length} {results.length === 1 ? 'dish' : 'dishes'} found
              </p>
              {results.length ? (
                <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                  <AnimatePresence mode="popLayout">
                    {results.map((d) => (
                      <motion.div key={d.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}>
                        <DishCard dish={d} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center py-16 text-center">
                  <SearchX className="h-12 w-12 text-brand" />
                  <p className="mt-4 font-semibold">{menu.favoritesOnly && favorites.length === 0 ? 'No favorites yet' : 'No dishes found'}</p>
                  <p className="mt-1 text-sm text-muted">
                    {menu.favoritesOnly && favorites.length === 0 ? 'Tap the heart on any dish to save it here.' : 'Try another search or category.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMenu({ query: '', category: 'all', favoritesOnly: false })}
                    className="mt-5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold"
                  >
                    Show all dishes
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
