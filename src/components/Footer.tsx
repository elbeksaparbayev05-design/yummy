import { Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { useShop, type InfoPage } from '../context/ShopContext'
import { Logo } from './ui'

const social: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z" />,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3c-2.4 0-2.7 0-3.7.1-3.2.1-5 1.9-5.2 5.2C3 9.3 3 9.6 3 12s0 2.7.1 3.7c.1 3.2 1.9 5 5.2 5.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c3.2-.1 5-1.9 5.2-5.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7c-.1-3.2-1.9-5-5.2-5.2C14.7 3 14.4 3 12 3zm0 1.6c2.4 0 2.6 0 3.6.1 2.4.1 3.5 1.2 3.6 3.6.1 1 .1 1.2.1 3.6s0 2.6-.1 3.6c-.1 2.4-1.2 3.5-3.6 3.6-1 .1-1.2.1-3.6.1s-2.6 0-3.6-.1c-2.4-.1-3.5-1.2-3.6-3.6-.1-1-.1-1.2-.1-3.6s0-2.6.1-3.6c.1-2.4 1.2-3.5 3.6-3.6 1-.1 1.2-.1 3.6-.1z" />
    ),
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com',
    icon: <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />,
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    icon: <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z" />,
  },
]

const YEAR = new Date().getFullYear()

export function Footer() {
  const { setInfoPage } = useShop()
  const linkCls = 'text-[13px] text-muted transition-colors hover:text-ink'

  const col = (title: string, items: ReactNode) => (
    <div>
      <h3 className="mb-4 text-[15px] font-semibold text-ink">{title}</h3>
      <ul className="flex flex-col gap-2.5">{items}</ul>
    </div>
  )

  const info = (label: string, page: InfoPage) => (
    <li key={page}>
      <button type="button" className={linkCls} onClick={() => setInfoPage(page)}>
        {label}
      </button>
    </li>
  )

  const anchor = (label: string, href: string) => (
    <li key={label}>
      <a className={linkCls} href={href}>
        {label}
      </a>
    </li>
  )

  return (
    <footer id="contact" className="mt-6 border-t border-line bg-white/60">
      <div className="container-y grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-14 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-[260px] text-[13px] leading-6 text-muted">
            Delicious meals from the best restaurants in town, delivered fresh and fast to your doorstep.
          </p>
          <div className="mt-5 flex gap-2.5">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft text-ink transition hover:-translate-y-0.5 hover:bg-brand"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {col('Quick Links', [anchor('Home', '#home'), anchor('Menu', '#popular'), anchor('About Us', '#about'), anchor('Contact', '#contact')])}
        {col('Others', [anchor('Categories', '#categories'), anchor('Popular Dishes', '#popular'), anchor('Special Offers', '#offers')])}
        {col('Support', [info('Help Center', 'help'), info('FAQs', 'faq'), info('Privacy Policy', 'privacy'), info('Terms & Conditions', 'terms')])}
        {col(
          'Contact Us',
          <>
            <li>
              <a href="mailto:hello@yummy.food" className={`${linkCls} flex items-center gap-2`}>
                <Mail className="h-4 w-4 text-brand" /> hello@yummy.food
              </a>
            </li>
            <li>
              <a href="tel:+998901234567" className={`${linkCls} flex items-center gap-2`}>
                <Phone className="h-4 w-4 text-brand" /> +998 90 123 45 67
              </a>
            </li>
            <li>
              <a
                href="https://maps.google.com/?q=Amir+Temur+Avenue+Tashkent"
                target="_blank"
                rel="noreferrer noopener"
                className={`${linkCls} flex items-start gap-2`}
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> 12 Amir Temur Ave, Tashkent
              </a>
            </li>
          </>,
        )}
      </div>
      <div className="border-t border-line">
        <div className="container-y flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted sm:flex-row">
          <p>© {YEAR} Yummy. All rights reserved.</p>
          <p>Made with love for food lovers.</p>
        </div>
      </div>
    </footer>
  )
}
