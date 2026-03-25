import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MenuHero } from "@/components/menu/menu-hero"
import { MenuSection } from "@/components/menu/menu-section"
import { MenuCTA } from "@/components/menu/menu-cta"
import { FloatingContact } from "@/components/floating-contact"
import { menuCategories } from "@/lib/data"

export const metadata: Metadata = {
  title: "Menu | Trattoria Cadorna dal 1947 - Cucina Romana Tradizionale",
  description: "Scopri il menu della Trattoria Cadorna: carbonara, cacio e pepe, amatriciana e tutti i classici della cucina romana. Primi, secondi, antipasti e dolci della tradizione laziale.",
}

export default function MenuPage() {
  return (
    <>
      <Header />
      <main>
        <MenuHero />
        
        {/* Menu Sections */}
        <div className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            {/* Menu Note */}
            <div className="max-w-2xl mx-auto text-center mb-16 p-6 bg-secondary rounded-lg border border-border">
              <p className="text-muted-foreground italic">
                Il menu può variare in base alla stagionalità e alla disponibilità delle materie prime.
              </p>
            </div>

            {/* Menu Categories */}
            <div className="space-y-20">
              {menuCategories.map((category, index) => (
                <MenuSection 
                  key={category.id} 
                  category={category} 
                  isAlternate={index % 2 === 1}
                />
              ))}
            </div>

            {/* Price Note */}
            <div className="max-w-2xl mx-auto text-center mt-16 p-6 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                Prezzi su richiesta. Per informazioni su allergie e intolleranze, si prega di consultare il personale di sala.
              </p>
            </div>
          </div>
        </div>

        <MenuCTA />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
