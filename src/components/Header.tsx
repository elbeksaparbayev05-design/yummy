import { AnimatePresence, motion } from 'framer-motion'
import { Heart, LogOut, Menu as MenuIcon, Search, ShoppingCart, User, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useShop } from '../context/ShopContext'
import { Logo } from './ui'
import { createPortal } from 'react-dom'
import { useDialog } from '../hooks/useOverlay'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#popular' },
  { label: 'Categories', href: '#categories' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const { cartCount, setCartOpen, openMenu, user, setAuthOpen, signOut, favorites } = useShop()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const [active, setActive] = useState('#home')
  const userRef = useRef<HTMLDivElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  useDialog(drawerRef, mobileOpen, () => setMobileOpen(false))

  useEffect(() => {
    if (!mobileOpen) return
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setMobileOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [mobileOpen])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = '#home'
      let best = -Infinity
      for (const l of links) {
        const top = document.querySelector(l.href)?.getBoundingClientRect().top
        if (top !== undefined && (atBottom || top <= 120) && top > best) {
          best = top
          current = l.href
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!userMenu) return
    const close = (e: MouseEvent) => !userRef.current?.contains(e.target as Node) && setUserMenu(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [userMenu])

  const iconBtn =
    'relative grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-white hover:shadow-card focus-visible:outline-2 focus-visible:outline-brand'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/85 shadow-[0_6px_24px_-16px_rgba(0,0,0,0.25)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-y flex h-[72px] items-center justify-between gap-4">
        <a href="#home" aria-label="Yummy home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                active === l.href ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {l.label}
              {active === l.href && (
                <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <button type="button" aria-label="Search dishes" className={iconBtn} onClick={() => openMenu({ query: '' })}>
            <Search className="h-[19px] w-[19px]" />
          </button>
          <button type="button" aria-label={`Open cart (${cartCount} items)`} className={iconBtn} onClick={() => setCartOpen(true)}>
            <ShoppingCart className="h-[19px] w-[19px]" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-ink ring-2 ring-cream"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <div className="relative hidden sm:block" ref={userRef}>
            <button
              type="button"
              aria-label={user ? 'Account menu' : 'Sign in'}
              className={iconBtn}
              onClick={() => (user ? setUserMenu((v) => !v) : setAuthOpen(true))}
            >
              {user ? (
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-[13px] font-bold">{user.name[0]?.toUpperCase()}</span>
              ) : (
                <User className="h-[19px] w-[19px]" />
              )}
            </button>
            <AnimatePresence>
              {userMenu && user && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-line bg-white p-2 shadow-float"
                >
                  <div className="px-3 py-2">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-muted">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenu(false)
                      openMenu({ favoritesOnly: true })
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-cream"
                  >
                    <Heart className="h-4 w-4 text-brand" /> My favorites ({favorites.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenu(false)
                      signOut()
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-cream"
                  >
                    <LogOut className="h-4 w-4 text-muted" /> Sign out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!user && (
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setAuthOpen(true)}
              className="ml-1 hidden rounded-full bg-noir px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-ink md:inline-flex"
            >
              Sign In
            </motion.button>
          )}

          <button type="button" aria-label="Open menu" className={`${iconBtn} lg:hidden`} onClick={() => setMobileOpen(true)}>
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-ink/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              ref={drawerRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              className="outline-none fixed top-0 right-0 z-50 flex h-dvh w-[82%] max-w-sm flex-col overflow-y-auto overscroll-contain bg-cream p-6 lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              aria-label="Mobile navigation"
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo />
                <button type="button" aria-label="Close menu" className={iconBtn} onClick={() => setMobileOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-base font-medium ${active === l.href ? 'bg-white text-ink shadow-card' : 'text-muted'}`}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3">
                {user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false)
                        openMenu({ favoritesOnly: true })
                      }}
                      className="flex items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold shadow-card"
                    >
                      <Heart className="h-4 w-4 text-brand" /> My favorites ({favorites.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false)
                        signOut()
                      }}
                      className="rounded-full bg-noir py-3 text-sm font-semibold text-white"
                    >
                      Sign out ({user.name.split(' ')[0]})
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      setAuthOpen(true)
                    }}
                    className="rounded-full bg-brand py-3 text-sm font-semibold"
                  >
                    Sign In / Get Started
                  </button>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </header>
  )
}
