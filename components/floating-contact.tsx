"use client"

import { useState, useEffect } from "react"
import { Phone, X } from "lucide-react"
import { restaurantInfo } from "@/lib/data"

export function FloatingContact() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 500px
      setIsVisible(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (isDismissed || !isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Dismiss Button */}
      <button
        onClick={() => setIsDismissed(true)}
        className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted/80 transition-colors shadow-sm"
        aria-label="Chiudi"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Contact Button */}
      <a
        href={restaurantInfo.phoneLink}
        className="flex items-center gap-3 bg-primary text-primary-foreground pl-5 pr-6 py-3 rounded-full shadow-lg hover:bg-primary/90 transition-colors group"
      >
        <span className="relative flex h-10 w-10 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground/30" />
          <Phone className="h-5 w-5 relative" />
        </span>
        <span className="font-medium">Prenota ora</span>
      </a>
    </div>
  )
}
