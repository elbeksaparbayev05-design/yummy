import { motion } from 'framer-motion'
import { Award, CreditCard, Headset, Truck } from 'lucide-react'
import { Reveal, SectionHeader } from './ui'

const features = [
  { icon: Truck, title: 'Fast Delivery', text: 'Quick delivery to your doorstep' },
  { icon: Award, title: 'Best Quality', text: 'Fresh ingredients, always' },
  { icon: CreditCard, title: 'Easy Payments', text: 'Multiple secure payment options' },
  { icon: Headset, title: '24/7 Support', text: "We're here to help you anytime" },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="container-y py-8 sm:py-10" aria-labelledby="about-title">
      <Reveal>
        <SectionHeader id="about-title" title="Why Choose Us" />
      </Reveal>
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {features.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.07}>
            <motion.div
              whileHover={{ y: -4 }}
              className="flex h-full items-center gap-4 rounded-2xl bg-white px-5 py-6 shadow-card sm:px-6 sm:py-7"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center text-brand">
                <Icon className="h-10 w-10" strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-[13px] leading-5 text-muted">{text}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
