import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { useShop } from '../context/ShopContext'
import { FREE_DELIVERY_THRESHOLD } from '../data/menu'
import { useDialog } from '../hooks/useOverlay'
import { money } from '../lib/format'

export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, setQty, removeFromCart, clearCart, subtotal, discount, deliveryFee, total, firstOrder, placeOrder, openMenu, openDish, user } =
    useShop()
  const [orderId, setOrderId] = useState<string | null>(null)
  const close = () => {
    setCartOpen(false)
    setTimeout(() => setOrderId(null), 300)
  }
  const ref = useRef<HTMLElement>(null)
  useDialog(ref, cartOpen, close)

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div className="fixed inset-0 z-[55] bg-ink/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            ref={ref}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="outline-none fixed top-0 right-0 z-[56] flex h-dvh w-full max-w-[420px] flex-col bg-cream shadow-float"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <ShoppingBag className="h-5 w-5 text-brand" /> Your Cart
              </h2>
              <div className="flex items-center gap-1">
                {cart.length > 0 && !orderId && (
                  <button type="button" onClick={clearCart} className="rounded-full px-3 py-1.5 text-xs font-medium text-muted hover:bg-white hover:text-ink">
                    Clear all
                  </button>
                )}
                <button type="button" aria-label="Close cart" onClick={close} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {orderId ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <motion.div initial={{ scale: 0.4, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
                  <CheckCircle2 className="h-20 w-20 fill-brand-soft text-brand" />
                </motion.div>
                <h3 className="mt-5 text-xl font-semibold">Order placed!</h3>
                <p className="mt-2 text-sm text-muted">
                  Order <span className="font-semibold text-ink">{orderId}</span> is being prepared
                  {user ? `, ${user.name.split(' ')[0]}` : ''}. Estimated delivery: 30 mins.
                </p>
                <p className="mt-4 rounded-xl bg-brand-soft px-4 py-2 text-[11px] text-ink/70">Demo checkout — no payment was taken and no real order was sent.</p>
                <button type="button" onClick={close} className="mt-6 rounded-full bg-noir px-6 py-3 text-sm font-semibold text-white">
                  Continue browsing
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-24 w-24 place-items-center rounded-full bg-brand-soft">
                  <ShoppingBag className="h-10 w-10 text-brand" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">Your cart is empty</h3>
                <p className="mt-1 text-sm text-muted">Add some delicious dishes to get started.</p>
                <button
                  type="button"
                  onClick={() => {
                    close()
                    openMenu()
                  }}
                  className="mt-6 rounded-full bg-brand px-6 py-3 text-sm font-semibold"
                >
                  Browse menu
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4 sm:px-6">
                  <AnimatePresence initial={false}>
                    {cart.map(({ dish, qty }) => (
                      <motion.li
                        key={dish.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}
                        className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card"
                      >
                        <button type="button" onClick={() => openDish(dish.id)} className="h-16 w-16 shrink-0 rounded-xl bg-[#F5F4F0] p-1.5" aria-label={`View ${dish.name}`}>
                          <img src={dish.image} alt="" className="h-full w-full object-contain" />
                        </button>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{dish.name}</p>
                          <p className="text-xs text-muted">{money(dish.price)} each</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button
                              type="button"
                              aria-label={`Decrease ${dish.name}`}
                              onClick={() => setQty(dish.id, qty - 1)}
                              className="grid h-7 w-7 place-items-center rounded-full border border-line hover:bg-cream"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold" aria-live="polite">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${dish.name}`}
                              onClick={() => setQty(dish.id, qty + 1)}
                              className="grid h-7 w-7 place-items-center rounded-full bg-brand hover:bg-brand-2"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-3">
                          <button
                            type="button"
                            aria-label={`Remove ${dish.name}`}
                            onClick={() => removeFromCart(dish.id)}
                            className="grid h-7 w-7 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                          <span className="text-sm font-bold">{money(dish.price * qty)}</span>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="border-t border-line bg-white px-5 pt-4 pb-6 sm:px-6">
                  {firstOrder && (
                    <p className="mb-3 flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-2 text-xs font-medium">
                      <Tag className="h-3.5 w-3.5 text-brand" /> First order: 20% OFF applied
                    </p>
                  )}
                  <dl className="space-y-1.5 text-sm">
                    <Row label="Subtotal" value={money(subtotal)} />
                    {discount > 0 && <Row label="Discount (20%)" value={`−${money(discount)}`} accent />}
                    <Row label="Delivery" value={deliveryFee === 0 ? 'Free' : money(deliveryFee)} />
                    {deliveryFee > 0 && <p className="text-[11px] text-muted">Free delivery on orders over {money(FREE_DELIVERY_THRESHOLD)}</p>}
                    <div className="flex justify-between border-t border-dashed border-line pt-2 text-base font-bold">
                      <dt>Total</dt>
                      <dd>{money(total)}</dd>
                    </div>
                  </dl>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => setOrderId(placeOrder())}
                    className="mt-4 w-full rounded-full bg-brand py-3.5 text-sm font-semibold transition hover:bg-brand-2"
                  >
                    Checkout · {money(total)}
                  </motion.button>
                  <p className="mt-2 text-center text-[11px] text-muted">Demo checkout — no payment is taken.</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className={accent ? 'font-semibold text-emerald-600' : 'font-medium'}>{value}</dd>
    </div>
  )
}
