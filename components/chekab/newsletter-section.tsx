"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, ArrowRight } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative rounded-xl bg-primary/10 border border-primary/20 p-8 md:p-12 lg:p-16 text-center overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-primary mx-auto mb-6">
              <Mail className="h-7 w-7" />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-balance">
              {"Unete a la comunidad padelera"}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              {"Recibe ofertas exclusivas, novedades y tips para mejorar tu juego. Sin spam, lo prometemos."}
            </p>

            {submitted ? (
              <div className="text-primary font-semibold text-lg">
                {"Ya estas dentro! Checka tu correo pronto."}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="flex-1 h-12 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <Button
                  type="submit"
                  className="h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6"
                >
                  Suscribirme
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
