import { atmosphereFeatures } from "@/lib/data"

export function Atmosphere() {
  return (
    <section id="atmosfera" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4">
            L'atmosfera
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-6 leading-tight">
            <span className="text-balance">
              Un angolo di Roma autentica
            </span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Varcate la soglia e lasciatevi avvolgere dall'atmosfera di una trattoria 
            d'altri tempi. Un luogo intimo e curato, dove ogni dettaglio racconta 
            la passione per l'accoglienza romana.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {atmosphereFeatures.map((feature, index) => (
            <article 
              key={feature.id}
              className={`group relative overflow-hidden rounded-lg ${
                index === 0 ? 'md:row-span-2' : ''
              }`}
            >
              {/* Image Placeholder */}
              <div className={`bg-muted ${index === 0 ? 'aspect-square md:aspect-auto md:h-full min-h-[400px]' : 'aspect-[16/10]'}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-muted-foreground text-xs">
                    Placeholder: {feature.placeholder}
                  </p>
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="font-serif text-xl md:text-2xl font-medium text-background mb-2">
                  {feature.title}
                </h3>
                <p className="text-background/80 text-sm md:text-base leading-relaxed max-w-md">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Description */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <p className="text-muted-foreground leading-relaxed">
            Perfetta per pranzi di lavoro, cene romantiche, incontri familiari o 
            semplicemente per chi cerca un pasto autentico lontano dai percorsi turistici. 
            Trattoria Cadorna è il luogo dove la convivialità romana prende vita.
          </p>
        </div>
      </div>
    </section>
  )
}
