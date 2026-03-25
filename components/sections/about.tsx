import { restaurantInfo } from "@/lib/data"

export function About() {
  return (
    <section id="storia" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Placeholder */}
          <div className="relative aspect-[4/5] bg-muted rounded-lg overflow-hidden order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-border flex items-center justify-center">
                  <span className="font-serif text-2xl">C</span>
                </div>
                <p className="text-sm">Placeholder: Historic restaurant interior</p>
              </div>
            </div>
            {/* Year Badge */}
            <div className="absolute bottom-6 left-6 bg-primary text-primary-foreground px-6 py-4 rounded">
              <span className="block text-3xl font-serif font-semibold">{restaurantInfo.founded}</span>
              <span className="text-xs uppercase tracking-wider opacity-80">Fondazione</span>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4">
              La nostra storia
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-8 leading-tight">
              <span className="text-balance">
                Una tavola romana che attraversa il tempo
              </span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                Dal {restaurantInfo.founded}, Trattoria Cadorna è un punto di riferimento per chi cerca 
                la vera cucina romana. Un luogo dove le ricette della tradizione vengono custodite 
                e tramandate con rispetto, generazione dopo generazione.
              </p>
              <p>
                Situata nel cuore di Roma, a pochi passi da Via Veneto e dal quartiere Sallustiano, 
                la nostra trattoria accoglie romani e viaggiatori in un'atmosfera raccolta e autentica. 
                Qui il tempo sembra scorrere più lentamente, tra i profumi della cucina e il calore 
                di un servizio familiare.
              </p>
              <p>
                Ogni piatto racconta una storia: la carbonara preparata come vuole la tradizione, 
                i carciofi alla romana che profumano di mentuccia, l'abbacchio che arriva 
                direttamente dalle campagne laziali. Ingredienti semplici, ricette senza tempo, 
                passione immutata.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-10 pt-8 border-t border-border">
              <blockquote className="font-serif text-xl italic text-foreground">
                "Tra ricette della tradizione, servizio familiare e un'atmosfera raccolta nel cuore della città."
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
