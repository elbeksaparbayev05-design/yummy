import { useState, type FormEvent } from 'react'
import { useShop } from '../context/ShopContext'
import { Modal } from './Modal'
import { Logo } from './ui'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function AuthModal() {
  const { authOpen, setAuthOpen, signIn } = useShop()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (mode === 'signup' && name.trim().length < 2) next.name = 'Please enter your name.'
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.'
    setErrors(next)
    if (Object.keys(next).length) return
    const fallback = email.split('@')[0].replace(/[._-]+/g, ' ')
    signIn({ name: (mode === 'signup' ? name : fallback).trim().replace(/\b\w/g, (c) => c.toUpperCase()), email: email.trim().toLowerCase() })
    setName('')
    setEmail('')
  }

  const input = 'w-full rounded-2xl border border-line bg-cream px-4 py-3 text-sm outline-none focus:border-brand focus:bg-white'

  return (
    <Modal open={authOpen} onClose={() => setAuthOpen(false)} label="Sign in" className="max-w-md">
      <form onSubmit={submit} noValidate className="p-7 sm:p-9">
        <Logo />
        <h2 className="mt-6 text-2xl font-bold">{mode === 'signin' ? 'Welcome back' : 'Get started'}</h2>
        <p className="mt-1 text-sm text-muted">{mode === 'signin' ? 'Sign in to save favorites and track orders.' : 'Create your Yummy account in seconds.'}</p>

        <div className="mt-6 space-y-3">
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="mb-1 block text-xs font-medium">
                Full name
              </label>
              <input id="auth-name" value={name} onChange={(e) => setName(e.target.value)} className={input} placeholder="Sarah Johnson" autoComplete="name" />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>
          )}
          <div>
            <label htmlFor="auth-email" className="mb-1 block text-xs font-medium">
              Email
            </label>
            <input id="auth-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} placeholder="you@example.com" autoComplete="email" />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
        </div>

        <button type="submit" className="mt-6 w-full rounded-full bg-brand py-3.5 text-sm font-semibold transition hover:bg-brand-2">
          {mode === 'signin' ? 'Sign In' : 'Create account'}
        </button>
        <p className="mt-4 text-center text-sm text-muted">
          {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            className="font-semibold text-ink underline-offset-2 hover:underline"
            onClick={() => {
              setErrors({})
              setMode(mode === 'signin' ? 'signup' : 'signin')
            }}
          >
            {mode === 'signin' ? 'Get Started' : 'Sign In'}
          </button>
        </p>
        <p className="mt-5 rounded-xl bg-brand-soft px-4 py-2.5 text-center text-[11px] text-ink/70">Demo mode — no password needed; your profile is stored only in this browser.</p>
      </form>
    </Modal>
  )
}
