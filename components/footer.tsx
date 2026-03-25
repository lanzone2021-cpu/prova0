import Link from "next/link"
import { MapPin, Phone, Clock, Instagram } from "lucide-react"
import { restaurantInfo, navigation } from "@/lib/data"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="font-serif text-2xl font-semibold tracking-tight">
                Trattoria Cadorna
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-background/60">
                dal 1947
              </span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Una tavola romana che attraversa il tempo, tra ricette della tradizione e accoglienza familiare nel cuore della città.
            </p>
            <a 
              href="#" 
              className="inline-flex items-center gap-2 text-background/70 hover:text-background transition-colors"
              aria-label="Seguici su Instagram"
            >
              <Instagram className="h-5 w-5" />
              <span className="text-sm">@trattoriacadorna</span>
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg mb-6">Navigazione</h3>
            <nav className="flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg mb-6">Contatti</h3>
            <div className="flex flex-col gap-4">
              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(restaurantInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-background/70 hover:text-background transition-colors group"
              >
                <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{restaurantInfo.address}</span>
              </a>
              <a 
                href={restaurantInfo.phoneLink}
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                <Phone className="h-5 w-5 shrink-0" />
                <span>{restaurantInfo.phone}</span>
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-serif text-lg mb-6">Orari</h3>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-3 text-background/70">
                <Clock className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-2">
                  <div>
                    <span className="text-background">Lunedì – Venerdì</span>
                    <p>{restaurantInfo.hours.weekdays.lunch}</p>
                    <p>{restaurantInfo.hours.weekdays.dinner}</p>
                  </div>
                  <div>
                    <span className="text-background">Sabato</span>
                    <p>{restaurantInfo.hours.saturday.dinner}</p>
                  </div>
                  <div>
                    <span className="text-background">Domenica</span>
                    <p>{restaurantInfo.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-background/50">
            <p>© {new Date().getFullYear()} Trattoria Cadorna dal 1947. Tutti i diritti riservati.</p>
            <p>Sito dimostrativo / contenuti aggiornabili</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
