import { Quote, Star } from "lucide-react"
import { testimonials } from "@/lib/data"

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4">
            Cosa dicono di noi
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-6">
            Le voci dei nostri ospiti
          </h2>
          
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-3 bg-card px-6 py-3 rounded-full shadow-sm">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Molto apprezzata per cucina romana, primi tradizionali e accoglienza
            </span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <article 
              key={testimonial.id}
              className="bg-card p-8 rounded-lg shadow-sm relative"
            >
              <Quote className="h-8 w-8 text-primary/20 absolute top-6 right-6" />
              <blockquote className="relative">
                <p className="text-foreground leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
                <footer className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <span className="font-serif text-sm text-muted-foreground">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">{testimonial.author}</span>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          Testimonianze rappresentative del sentiment pubblico. Layout dimostrativo.
        </p>
      </div>
    </section>
  )
}
