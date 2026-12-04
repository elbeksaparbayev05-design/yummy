import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { Reveal } from './ui'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Newsletter() {
  const [subscribers, setSubscribers] = useLocalStorage<string[]>('yummy:subscribers', [])
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const value = email.trim().toLowerCase()
    setSuccess('')
    if (!value) return setError('Please enter your email address.')
    if (!EMAIL_RE.test(value)) return setError('Please enter a valid email address.')
    if (subscribers.includes(value)) return setError('This email is already subscribed.')
    setSubscribers((s) => [...s, value])
    setError('')
    setEmail('')
    setSuccess(`You're subscribed! Deals will be sent to ${value}.`)
  }

  return (
    <section className="container-y py-8 sm:py-10" aria-label="Newsletter">
      <Reveal>
        <div className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-5 overflow-hidden rounded-[20px] bg-[#F3F2EE] px-6 py-7 sm:px-10 md:grid-cols-[130px_minmax(0,1fr)] lg:grid-cols-[150px_minmax(0,1fr)_minmax(0,1.25fr)] md:gap-8 md:py-6 lg:px-14">
          <img src="/images/basket.webp" alt="Paper bags full of fresh groceries" loading="lazy" className="mx-auto hidden h-[120px] w-auto object-contain drop-shadow-[0_12px_12px_rgba(0,0,0,0.15)] md:block" />
          <h2 className="text-center text-lg leading-snug font-semibold text-ink sm:text-xl md:text-left">
            Stay updated with our latest
            <br className="hidden xl:block" /> deals and offers
          </h2>
          <form onSubmit={submit} noValidate className="w-full md:col-span-2 lg:col-span-1">
            <div
              className={`flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-card ring-2 transition ${
                error ? 'ring-red-300' : 'ring-transparent focus-within:ring-brand/60'
              }`}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Enter your email"
                autoComplete="email"
                aria-invalid={!!error}
                aria-describedby="newsletter-msg"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-ink transition hover:bg-brand-2 sm:px-8"
              >
                Subscribe
              </motion.button>
            </div>
            <div id="newsletter-msg" aria-live="polite" className="min-h-[20px] pt-2 pl-5 text-xs">
              <AnimatePresence mode="wait">
                {error && (
                  <motion.p key="e" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500">
                    {error}
                  </motion.p>
                )}
                {success && (
                  <motion.p
                    key="s"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 font-medium text-emerald-600"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> {success}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  )
}
