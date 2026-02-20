import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Truck } from "lucide-react"

export function FeaturedBanner() {
  return (
    <section className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative rounded-xl overflow-hidden bg-card border border-border">
          <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-24 -translate-x-1/2 bg-gradient-to-r from-card via-card/70 to-transparent md:block" />
          <div className="grid md:grid-cols-2 items-center">
            {/* Content */}
            <div className="p-8 lg:p-12 text-center md:text-left">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-medium">
                Nueva Coleccion 2025
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3 text-balance">
                Metalbone Ctrl 3.3
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-md mx-auto md:mx-0">
                {"Potencia, control y versatilidad. Elige lo mejor con el Metalbone Ctrl 3.3 de adidas. La pala elegida por los profesionales."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 items-center md:items-start">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6">
                  {"Comprar Ahora"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <Truck className="h-4 w-4" />
                  {"Env\u00edo gratis"}
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative aspect-[4/3] md:aspect-auto md:h-full min-h-[280px] flex items-center justify-center">
              <Image
                src="/images/galanm.jpg"
                alt="Jugador destacado"
                fill
                className="object-cover object-[center_74%] md:hidden"
              />
              <Image
                src="/images/galan.jpg"
                alt="Jugador destacado"
                fill
                className="hidden object-cover object-center md:object-right md:block"
              />
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-card via-card/70 to-transparent md:hidden" />
              <div className="absolute inset-0 bg-gradient-to-r from-card/50 via-transparent to-transparent md:from-card via-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
