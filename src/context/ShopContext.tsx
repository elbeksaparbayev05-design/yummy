import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { DELIVERY_FEE, FIRST_ORDER_DISCOUNT, FREE_DELIVERY_THRESHOLD, dishById, type CategoryId, type Dish } from '../data/menu'
import { useLocalStorage } from '../hooks/useLocalStorage'

export interface CartLine {
  dish: Dish
  qty: number
}

export interface DemoUser {
  name: string
  email: string
}

export type InfoPage = 'help' | 'faq' | 'privacy' | 'terms'

interface Toast {
  id: number
  message: string
}

interface MenuState {
  open: boolean
  category: CategoryId | 'all'
  query: string
  favoritesOnly: boolean
}

interface ShopContextValue {
  cart: CartLine[]
  cartCount: number
  subtotal: number
  discount: number
  deliveryFee: number
  total: number
  firstOrder: boolean
  addToCart: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  placeOrder: () => string | null

  favorites: string[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void

  cartOpen: boolean
  setCartOpen: (open: boolean) => void

  menu: MenuState
  openMenu: (opts?: Partial<Omit<MenuState, 'open'>>) => void
  setMenu: (patch: Partial<MenuState>) => void
  closeMenu: () => void

  activeDish: Dish | null
  openDish: (id: string) => void
  closeDish: () => void

  user: DemoUser | null
  authOpen: boolean
  setAuthOpen: (open: boolean) => void
  signIn: (user: DemoUser) => void
  signOut: () => void

  infoPage: InfoPage | null
  setInfoPage: (page: InfoPage | null) => void

  toasts: Toast[]
  notify: (message: string) => void
}

const ShopContext = createContext<ShopContextValue | null>(null)

const round = (n: number) => Math.round(n * 100) / 100

export function ShopProvider({ children }: { children: ReactNode }) {
  const [rawCart, setRawCart] = useLocalStorage<Record<string, number>>('yummy:cart', {})
  const [favorites, setFavorites] = useLocalStorage<string[]>('yummy:favorites', [])
  const [orders, setOrders] = useLocalStorage<{ id: string; total: number; date: string }[]>('yummy:orders', [])
  const [user, setUser] = useLocalStorage<DemoUser | null>('yummy:user', null)

  const [cartOpen, setCartOpen] = useState(false)
  const [menu, setMenuState] = useState<MenuState>({ open: false, category: 'all', query: '', favoritesOnly: false })
  const [activeDish, setActiveDish] = useState<Dish | null>(null)
  const [authOpen, setAuthOpen] = useState(false)
  const [infoPage, setInfoPage] = useState<InfoPage | null>(null)
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(0)

  const notify = useCallback((message: string) => {
    const id = ++toastId.current
    setToasts((t) => [...t.slice(-2), { id, message }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600)
  }, [])

  const cart = useMemo<CartLine[]>(
    () =>
      Object.entries(rawCart)
        .map(([id, qty]) => ({ dish: dishById(id), qty }))
        .filter((l): l is CartLine => !!l.dish && l.qty > 0),
    [rawCart],
  )

  const cartCount = cart.reduce((n, l) => n + l.qty, 0)
  const subtotal = round(cart.reduce((n, l) => n + l.qty * l.dish.price, 0))
  const firstOrder = orders.length === 0
  const discount = firstOrder ? round(subtotal * FIRST_ORDER_DISCOUNT) : 0
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
  const total = round(subtotal - discount + deliveryFee)

  const addToCart = useCallback(
    (id: string, qty = 1) => {
      const dish = dishById(id)
      if (!dish) return
      setRawCart((c) => ({ ...c, [id]: Math.min(99, (c[id] ?? 0) + qty) }))
      notify(`${dish.name} added to cart`)
    },
    [setRawCart, notify],
  )

  const setQty = useCallback(
    (id: string, qty: number) =>
      setRawCart((c) => {
        const next = { ...c }
        if (qty <= 0) delete next[id]
        else next[id] = Math.min(99, qty)
        return next
      }),
    [setRawCart],
  )

  const removeFromCart = useCallback((id: string) => setQty(id, 0), [setQty])
  const clearCart = useCallback(() => setRawCart({}), [setRawCart])

  const placeOrder = useCallback(() => {
    if (cart.length === 0) return null
    const id = `YM-${Date.now().toString().slice(-6)}`
    setOrders((o) => [...o, { id, total, date: new Date().toISOString() }])
    setRawCart({})
    return id
  }, [cart.length, total, setOrders, setRawCart])

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites])
  const toggleFavorite = useCallback(
    (id: string) => {
      const dish = dishById(id)
      const has = favorites.includes(id)
      setFavorites((f) => (has ? f.filter((x) => x !== id) : [...f, id]))
      if (dish) notify(has ? `Removed ${dish.name} from favorites` : `Saved ${dish.name} to favorites`)
    },
    [favorites, setFavorites, notify],
  )

  const openMenu = useCallback(
    (opts: Partial<Omit<MenuState, 'open'>> = {}) =>
      setMenuState({ open: true, category: 'all', query: '', favoritesOnly: false, ...opts }),
    [],
  )
  const setMenu = useCallback((patch: Partial<MenuState>) => setMenuState((m) => ({ ...m, ...patch })), [])
  const closeMenu = useCallback(() => setMenuState((m) => ({ ...m, open: false })), [])

  const openDish = useCallback((id: string) => setActiveDish(dishById(id) ?? null), [])
  const closeDish = useCallback(() => setActiveDish(null), [])

  const signIn = useCallback(
    (u: DemoUser) => {
      setUser(u)
      setAuthOpen(false)
      notify(`Welcome, ${u.name.split(' ')[0]}!`)
    },
    [setUser, notify],
  )
  const signOut = useCallback(() => {
    setUser(null)
    notify('Signed out')
  }, [setUser, notify])

  const value: ShopContextValue = {
    cart,
    cartCount,
    subtotal,
    discount,
    deliveryFee,
    total,
    firstOrder,
    addToCart,
    setQty,
    removeFromCart,
    clearCart,
    placeOrder,
    favorites,
    isFavorite,
    toggleFavorite,
    cartOpen,
    setCartOpen,
    menu,
    openMenu,
    setMenu,
    closeMenu,
    activeDish,
    openDish,
    closeDish,
    user,
    authOpen,
    setAuthOpen,
    signIn,
    signOut,
    infoPage,
    setInfoPage,
    toasts,
    notify,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used inside ShopProvider')
  return ctx
}
