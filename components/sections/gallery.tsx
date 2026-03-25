import { galleryImages } from "@/lib/data"

export function Gallery() {
  return (
    <section id="galleria" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4">
            Galleria
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-6">
            Immagini dalla nostra tavola
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Scorci della nostra trattoria, dei nostri piatti e dell'atmosfera 
            che ti aspetta ogni giorno.
          </p>
        </div>

        {/* Editorial Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image, index) => {
            // Create varied sizes for editorial feel
            const isLarge = index === 0 || index === 5
            const isTall = index === 2 || index === 7
            
            return (
              <div 
                key={image.id}
                className={`relative overflow-hidden rounded-lg bg-muted group cursor-pointer
                  ${isLarge ? 'col-span-2 row-span-2' : ''}
                  ${isTall ? 'row-span-2' : ''}
                `}
              >
                <div className={`${isLarge ? 'aspect-square' : isTall ? 'aspect-[3/4]' : 'aspect-square'} w-full h-full`}>
                  {/* Placeholder Content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-muted-foreground p-4">
                      <p className="text-xs">{image.placeholder}</p>
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-6">
                    <p className="text-background text-sm">{image.alt}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Note */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          Immagini placeholder da sostituire con fotografie reali della trattoria
        </p>
      </div>
    </section>
  )
}
