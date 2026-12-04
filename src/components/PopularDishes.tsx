import { useShop } from '../context/ShopContext'
import { popularDishes } from '../data/menu'
import { DishCard } from './DishCard'
import { Reveal, SectionHeader } from './ui'

export function PopularDishes() {
  const { openMenu } = useShop()
  return (
    <section id="popular" className="container-y py-6 sm:py-10" aria-labelledby="popular-title">
      <Reveal>
        <SectionHeader id="popular-title" title="Popular Dishes" onViewAll={() => openMenu()} />
      </Reveal>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {popularDishes.map((d, i) => (
          <Reveal key={d.id} delay={i * 0.08} className="h-full">
            <DishCard dish={d} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
