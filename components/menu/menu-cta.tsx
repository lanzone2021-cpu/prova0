import { Phone, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { restaurantInfo } from "@/lib/data"

export function MenuCTA() {
  return (
    <section className="py-20 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
            Ti aspettiamo alla nostra tavola
          </h2>
          
          <p className="text-muted-foreground text-lg mb-10">
            Per prenotazioni e richieste particolari, contattaci telefonicamente. 
            Saremo lieti di consigliarti e accoglierti.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base px-8" asChild>
              <a href={restaurantInfo.phoneLink}>
                Prenota un tavolo
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8" asChild>
              <a href={restaurantInfo.phoneLink}>
                <Phone className="mr-2 h-5 w-5" />
                {restaurantInfo.phone}
              </a>
            </Button>
          </div>

          {/* Hours Reminder */}
          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Orari:</span>{" "}
              Lun–Ven {restaurantInfo.hours.weekdays.lunch} / {restaurantInfo.hours.weekdays.dinner} | 
              Sab {restaurantInfo.hours.saturday.dinner} | 
              Dom {restaurantInfo.hours.sunday}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
