import { Phone, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { restaurantInfo } from "@/lib/data"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-foreground/75">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        {/* Image placeholder indicator */}
        <div className="absolute bottom-4 right-4 bg-background/20 backdrop-blur-sm text-background/80 text-xs px-3 py-1.5 rounded">
          Placeholder: Interior or plated Roman pasta image
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary-foreground/90 px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-sm font-medium tracking-wide">Trattoria storica romana</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-background font-medium leading-[1.1] mb-6">
            <span className="text-balance">
              {restaurantInfo.tagline}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-background/80 leading-relaxed max-w-2xl mb-10">
            {restaurantInfo.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-base px-8" asChild>
              <a href={restaurantInfo.phoneLink}>
                Prenota un tavolo
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 bg-transparent border-background/30 text-background hover:bg-background/10 hover:text-background" asChild>
              <a href={restaurantInfo.phoneLink}>
                <Phone className="mr-2 h-5 w-5" />
                Chiama ora
              </a>
            </Button>
          </div>

          {/* Quick Info */}
          <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-background/20">
            <div className="text-background/70">
              <span className="block text-xs uppercase tracking-wider mb-1">Indirizzo</span>
              <span className="text-background text-sm">{restaurantInfo.address}</span>
            </div>
            <div className="text-background/70">
              <span className="block text-xs uppercase tracking-wider mb-1">Telefono</span>
              <span className="text-background text-sm">{restaurantInfo.phone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-background/50">
        <span className="text-xs uppercase tracking-wider">Scopri</span>
        <div className="w-px h-12 bg-gradient-to-b from-background/50 to-transparent" />
      </div>
    </section>
  )
}
