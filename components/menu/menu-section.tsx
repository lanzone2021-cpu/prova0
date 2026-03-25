interface MenuItem {
  name: string
  description: string
}

interface MenuCategory {
  id: string
  name: string
  description: string
  items: MenuItem[]
}

interface MenuSectionProps {
  category: MenuCategory
  isAlternate?: boolean
}

export function MenuSection({ category, isAlternate }: MenuSectionProps) {
  return (
    <section id={category.id} className="scroll-mt-32">
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 ${isAlternate ? 'lg:flex-row-reverse' : ''}`}>
        {/* Header Column */}
        <div className={`lg:col-span-4 ${isAlternate ? 'lg:col-start-9' : ''}`}>
          <div className="lg:sticky lg:top-32">
            <span className="inline-block text-primary text-xs font-medium uppercase tracking-wider mb-3">
              {String(category.items.length).padStart(2, '0')} piatti
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-4">
              {category.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {category.description}
            </p>
            
            {/* Decorative Line */}
            <div className="hidden lg:block mt-8 w-16 h-px bg-border" />
          </div>
        </div>

        {/* Items Column */}
        <div className={`lg:col-span-7 ${isAlternate ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-6'}`}>
          <div className="divide-y divide-border">
            {category.items.map((item, index) => (
              <article 
                key={index}
                className="py-6 first:pt-0 last:pb-0 group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Price Placeholder */}
                  <div className="shrink-0 text-right">
                    <span className="text-xs text-muted-foreground/70 italic">
                      —
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
