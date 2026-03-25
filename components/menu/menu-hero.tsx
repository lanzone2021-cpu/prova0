import { restaurantInfo } from "@/lib/data"

export function MenuHero() {
  return (
    <section className="relative py-24 md:py-32 bg-foreground text-background">
      {/* Decorative Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-background/10 border border-background/20 text-background/90 px-4 py-2 rounded-full mb-8">
            <span className="font-serif text-sm">Dal {restaurantInfo.founded}</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium mb-6 leading-tight">
            Il nostro menu
          </h1>
          
          <p className="text-background/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            I sapori autentici della cucina romana, dalle ricette storiche 
            ai piatti che da generazioni accompagnano la nostra tavola.
          </p>

          {/* Cuisine Description */}
          <div className="mt-10 pt-8 border-t border-background/20">
            <p className="text-background/60 text-sm uppercase tracking-wider">
              {restaurantInfo.cuisine}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
