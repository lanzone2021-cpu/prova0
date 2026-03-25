import { MapPin, Phone, Clock, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { restaurantInfo } from "@/lib/data"

export function Contact() {
  return (
    <section id="contatti" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Info Column */}
          <div>
            <span className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4">
              Contatti e prenotazioni
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-6 leading-tight">
              <span className="text-balance">
                Vieni a trovarci
              </span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Per prenotazioni e informazioni, contattaci telefonicamente. 
              Saremo lieti di accoglierti alla nostra tavola.
            </p>

            {/* Contact Cards */}
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Indirizzo</h3>
                  <p className="text-muted-foreground">{restaurantInfo.address}</p>
                  <a 
                    href={`https://maps.google.com/?q=${encodeURIComponent(restaurantInfo.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary text-sm mt-2 hover:underline"
                  >
                    <Navigation className="h-4 w-4" />
                    Come raggiungerci
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Telefono</h3>
                  <a 
                    href={restaurantInfo.phoneLink}
                    className="text-2xl font-serif text-foreground hover:text-primary transition-colors"
                  >
                    {restaurantInfo.phone}
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">
                    Chiama per prenotare il tuo tavolo
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-3">Orari di apertura</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Lunedì – Venerdì</span>
                      <span className="text-foreground">{restaurantInfo.hours.weekdays.lunch} / {restaurantInfo.hours.weekdays.dinner}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sabato</span>
                      <span className="text-foreground">{restaurantInfo.hours.saturday.dinner}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Domenica</span>
                      <span className="text-foreground">{restaurantInfo.hours.sunday}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button size="lg" className="flex-1" asChild>
                <a href={restaurantInfo.phoneLink}>
                  <Phone className="mr-2 h-5 w-5" />
                  Chiama per prenotare
                </a>
              </Button>
              <Button size="lg" variant="outline" className="flex-1" asChild>
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(restaurantInfo.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="mr-2 h-5 w-5" />
                  Come raggiungerci
                </a>
              </Button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative">
            <div className="aspect-square lg:aspect-auto lg:h-full min-h-[400px] bg-muted rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-muted-foreground p-8">
                  <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-sm mb-2">Area mappa</p>
                  <p className="text-xs opacity-70">
                    Placeholder per Google Maps embed o mappa interattiva
                  </p>
                </div>
              </div>
              {/* Location Pin Indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <MapPin className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rotate-45" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
