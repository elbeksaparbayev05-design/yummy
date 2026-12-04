import { AuthModal } from './components/AuthModal'
import { CartDrawer } from './components/CartDrawer'
import { Categories } from './components/Categories'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { InfoModal } from './components/InfoModal'
import { MenuModal } from './components/MenuModal'
import { Newsletter } from './components/Newsletter'
import { PopularDishes } from './components/PopularDishes'
import { ProductModal } from './components/ProductModal'
import { PromoBanner } from './components/PromoBanner'
import { Testimonials } from './components/Testimonials'
import { Toasts } from './components/Toasts'
import { WhyChooseUs } from './components/WhyChooseUs'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <PopularDishes />
        <PromoBanner />
        <WhyChooseUs />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
      <MenuModal />
      <ProductModal />
      <AuthModal />
      <InfoModal />
      <Toasts />
    </>
  )
}
