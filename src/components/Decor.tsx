export function TomatoHalf({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <circle cx="32" cy="32" r="30" fill="#E3262B" />
      <circle cx="32" cy="32" r="25" fill="#F0453A" />
      <path d="M32 10c6 6 6 16 0 22-6-6-6-16 0-22z" fill="#FF7A63" opacity=".9" />
      <path d="M32 32c8 0 15 5 17 12-8 1-15-4-17-12zM32 32c-8 0-15 5-17 12 8 1 15-4 17-12z" fill="#FF7A63" opacity=".9" />
      <g fill="#FFE2A8">
        <ellipse cx="27" cy="20" rx="1.6" ry="2.4" />
        <ellipse cx="37" cy="20" rx="1.6" ry="2.4" />
        <ellipse cx="22" cy="40" rx="2.4" ry="1.6" />
        <ellipse cx="42" cy="40" rx="2.4" ry="1.6" />
        <ellipse cx="32" cy="45" rx="1.6" ry="2.4" />
      </g>
      <circle cx="32" cy="32" r="4" fill="#FFB3A1" />
    </svg>
  )
}

export function BasilLeaf({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M8 52C10 26 28 8 56 8c0 28-20 46-48 44z" fill="#43A047" />
      <path d="M8 52C10 26 28 8 56 8c-4 20-22 40-48 44z" fill="#66BB6A" />
      <path d="M10 50C24 36 36 24 52 12" stroke="#2E7D32" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function LimeSlice({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <circle cx="32" cy="32" r="30" fill="#7CB342" />
      <circle cx="32" cy="32" r="26" fill="#F1F8C8" />
      <circle cx="32" cy="32" r="23" fill="#C5E063" />
      <g stroke="#F1F8C8" strokeWidth="2.4">
        <path d="M32 9v46M9 32h46M16 16l32 32M48 16 16 48" />
      </g>
      <circle cx="32" cy="32" r="3" fill="#F1F8C8" />
    </svg>
  )
}

export function Meatball({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <radialGradient id="mb" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#C9733A" />
          <stop offset=".6" stopColor="#8E4317" />
          <stop offset="1" stopColor="#5E2A0D" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="url(#mb)" />
      <g fill="#E39A5B" opacity=".55">
        <circle cx="22" cy="22" r="3" />
        <circle cx="36" cy="18" r="2" />
        <circle cx="30" cy="30" r="2.4" />
        <circle cx="42" cy="34" r="2" />
      </g>
    </svg>
  )
}

export function Sparkles({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <path d="M8 40 20 34M14 18l12 10M34 6l2 14" />
    </svg>
  )
}

export function QuoteMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 24" className={className} aria-hidden fill="currentColor">
      <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h6v12H0zm18 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h6v12H18z" />
    </svg>
  )
}
