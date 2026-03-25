import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { FeaturedDishes } from "@/components/sections/featured-dishes"
import { Atmosphere } from "@/components/sections/atmosphere"
import { Testimonials } from "@/components/sections/testimonials"
import { Gallery } from "@/components/sections/gallery"
import { Contact } from "@/components/sections/contact"
import { CTABand } from "@/components/sections/cta-band"
import { FloatingContact } from "@/components/floating-contact"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <FeaturedDishes />
        <Atmosphere />
        <Gallery />
        <Testimonials />
        <Contact />
        <CTABand />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
