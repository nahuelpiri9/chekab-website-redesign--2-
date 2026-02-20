"use client"

import { useState } from "react"
import { X } from "lucide-react"

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative bg-primary text-primary-foreground py-2.5 px-4 text-center text-sm font-medium">
      <p>
        {"Intercambia tu pala usada y obt\u00e9n hasta "}
        <span className="font-bold underline underline-offset-2">30% de descuento</span>
        {" en tu nueva pala \u2192"}
      </p>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
        aria-label="Cerrar"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
