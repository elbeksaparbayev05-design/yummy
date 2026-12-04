import { useShop, type InfoPage } from '../context/ShopContext'
import { Modal } from './Modal'

const pages: Record<InfoPage, { title: string; items: [string, string][] }> = {
  help: {
    title: 'Help Center',
    items: [
      ['Tracking an order', 'After checkout you receive an order number. Our riders deliver most orders within 30 minutes.'],
      ['Changing an order', 'Contact support within 5 minutes of ordering and we will update it before the kitchen starts cooking.'],
      ['Contact us', 'Email hello@yummy.food or call +998 90 123 45 67 — we are available 24/7.'],
    ],
  },
  faq: {
    title: 'FAQs',
    items: [
      ['How does the 20% first-order discount work?', 'It is applied automatically in your cart on your very first order — no code needed.'],
      ['Is delivery free?', 'Delivery is free on orders over $30. Smaller orders have a flat $2.49 fee.'],
      ['Which payment methods are accepted?', 'Cards, Apple Pay, Google Pay and cash on delivery. (This demo site does not take real payments.)'],
      ['Are my cart and favorites saved?', 'Yes — they are stored in your browser, so they will still be there when you come back.'],
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    items: [
      ['What we store', 'This demo stores your cart, favorites, demo profile and newsletter email in your browser’s localStorage only.'],
      ['Sharing', 'No data is sent to any server or third party.'],
      ['Deleting your data', 'Clear your browser’s site data to remove everything instantly.'],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    items: [
      ['Demo service', 'Yummy is a demonstration website. Orders placed here are not fulfilled and no payment is taken.'],
      ['Prices', 'Menu prices and offers are illustrative and may change at any time.'],
      ['Content', 'Food photography is used for demonstration purposes.'],
    ],
  },
}

export function InfoModal() {
  const { infoPage, setInfoPage } = useShop()
  const page = infoPage ? pages[infoPage] : null
  return (
    <Modal open={!!page} onClose={() => setInfoPage(null)} label={page?.title ?? 'Information'}>
      {page && (
        <div className="p-7 sm:p-9">
          <h2 className="pr-10 text-2xl font-bold">{page.title}</h2>
          <dl className="mt-6 space-y-5">
            {page.items.map(([q, a]) => (
              <div key={q}>
                <dt className="text-sm font-semibold">{q}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </Modal>
  )
}
