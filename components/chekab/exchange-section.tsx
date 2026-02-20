"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  ArrowLeftRight,
  ShoppingBag,
  Camera,
  BadgeDollarSign,
  PackageCheck,
  ChevronRight,
  CheckCircle2,
  Leaf,
  Heart,
  Zap,
} from "lucide-react"

const steps = [
  {
    icon: ShoppingBag,
    number: "01",
    title: "Elige tu pala nueva",
    description:
      "Explora nuestro cat\u00e1logo y elige la pala con la que sue\u00f1as. Tenemos todas las marcas top.",
    detail: "NOX, adidas, Bullpadel, HEAD y m\u00e1s",
  },
  {
    icon: Camera,
    number: "02",
    title: "Reg\u00edstra tu pala usada",
    description:
      "Ingresa marca, modelo, a\u00f1o y sube 4 fotos. Nuestro sistema la eval\u00faa al instante.",
    detail: "Cara frontal, trasera, mango y marco",
  },
  {
    icon: BadgeDollarSign,
    number: "03",
    title: "Recibe tu descuento",
    description:
      "Te ofrecemos un valor real y justo por tu pala actual que se aplica directo a tu compra.",
    detail: "Descuento inmediato en tu carrito",
  },
  {
    icon: PackageCheck,
    number: "04",
    title: "Recibe y env\u00eda",
    description:
      "Recibe tu pala nueva y coord\u00ednamos la recolecci\u00f3n de tu pala usada. Sin complicaciones.",
    detail: "Nosotros nos encargamos de la log\u00edstica",
  },
]

const stats = [
  { value: "200+", label: "Intercambios exitosos" },
  { value: "$2,500", label: "Descuento promedio (MXN)" },
  { value: "48hrs", label: "Tiempo de evaluaci\u00f3n" },
]

export function ExchangeSection() {
  const [activeStep, setActiveStep] = useState(0)
  const [isCompareInView, setIsCompareInView] = useState(false)
  const compareCardRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = compareCardRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCompareInView(entry.isIntersecting)
      },
      { threshold: 0.45 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="intercambio" className="relative pt-24 pb-10 lg:pt-32 lg:pb-12 overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-[oklch(0.12_0.01_120/0.3)] to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-5 py-2 text-sm font-medium text-primary mb-8">
            <ArrowLeftRight className="h-4 w-4" />
            <span>Programa De Mano en Mano</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
            {"Tu pala vieja vale "}
            <span className="relative">
              <span className="relative inline-flex items-center">
                <span
                  aria-hidden="true"
                  className="absolute -inset-x-2 -inset-y-1 rounded-md bg-primary/35 blur-md md:bg-primary/25"
                />
                <span className="relative rounded-md border border-primary/30 bg-primary/15 px-2 py-0.5 text-primary drop-shadow-sm">
                  dinero real
                </span>
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2 8C40 2 80 2 100 5C120 8 160 8 198 3"
                  stroke="oklch(0.62 0.14 120)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {"\u00bfTienes una pala que ya no usas? Nosotros te la intercambiamos al momento en que compras una nueva. Sin vender por tu cuenta, sin esperar compradores, sin complicaciones."}
          </p>
        </div>

        {/* Main content: Image + Steps interactive */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
          {/* Left: Visual showcase */}
          <div className="relative">
            <div
              ref={compareCardRef}
              id="exchange-compare-card"
              className={`relative aspect-[4/3] rounded-xl overflow-hidden border transition-all duration-500 ${
                isCompareInView
                  ? "border-primary/70 shadow-lg shadow-primary/40"
                  : "border-border/50"
              }`}
            >
              {isCompareInView && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 z-0 rounded-2xl border border-primary/40 opacity-70 blur-[2px]"
                />
              )}
              <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,oklch(0.62_0.14_120/0.12),transparent_65%)]" />
              <div className="grid h-full grid-cols-2">
                <div id="exchange-used-slot" className="relative group/used">
                  <div className="relative z-0 h-full w-full flex items-center justify-center p-6 md:p-8">
                    <div className="relative h-full w-full max-w-[260px] max-h-[320px]">
                      <Image
                        src="/images/Gemini_Generated_Image_bz06wmbz06wmbz06 (1).png"
                        alt="Pala usada para intercambio"
                        fill
                        className="object-contain scale-[0.78] transition-transform duration-500 group-hover/used:scale-[0.82]"
                      />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                    <div className="absolute -left-1/2 top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-primary/35 to-transparent opacity-0 blur-xl transition-all duration-700 group-hover/used:left-[120%] group-hover/used:opacity-100" />
                  </div>
                  <div className="absolute inset-0 z-10 bg-background/25" />
                  <div className="absolute top-3 left-3 z-30 rounded-md bg-background/80 px-2.5 py-1 text-[11px] font-semibold text-foreground border border-border/60">
                    Pala usada
                  </div>
                </div>

                <div id="exchange-new-slot" className="relative group/new">
                  <div className="relative z-0 h-full w-full flex items-center justify-center p-6 md:p-8">
                    <div className="relative h-full w-full max-w-[300px] max-h-[360px]">
                      <Image
                        src="/images/at10-luxury-genius-18k-alum-buenos-aires-limited-edition-packpatorbap1-8435778902317-736233-54e962b3aa6bd58aa617496711678222-1024-1024.webp"
                        alt="Pala nueva de intercambio"
                        fill
                        className="object-contain scale-[1.1] transition-transform duration-500 group-hover/new:scale-[1.14]"
                      />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                    <div className="absolute -left-1/2 top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-primary/35 to-transparent opacity-0 blur-xl transition-all duration-700 group-hover/new:left-[120%] group-hover/new:opacity-100" />
                  </div>
                  <div className="absolute inset-0 z-10 bg-background/15" />
                  <div className="absolute top-3 left-3 z-30 rounded-md bg-primary text-primary-foreground px-2.5 py-1 text-[11px] font-semibold">
                    Pala nueva
                  </div>
                </div>
              </div>

              <div id="exchange-center-slot" className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
                <div className="flex items-center justify-center rounded-full border border-primary/40 bg-card/90 p-3 shadow-lg shadow-primary/10 animate-pulse">
                  <ArrowLeftRight className="h-5 w-5 text-primary" />
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />

              {/* Bottom overlay stats */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="grid grid-cols-3 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-xl md:text-2xl font-bold text-primary">
                        {stat.value}
                      </div>
                      <div className="text-xs text-foreground/70 leading-tight mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sustainability callout */}
            <div className="mt-6 flex items-start gap-4 p-4 rounded-lg bg-primary/[0.06] border border-primary/15">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">
                  {"P\u00e1del sostenible"}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {"Cada intercambio le da una segunda vida a una pala. Menos desperdicio, m\u00e1s juego."}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive steps */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-primary mb-8">
              {"C\u00f3mo funciona"}
            </h3>

            <div className="flex flex-col gap-3">
              {steps.map((step, index) => {
                const isActive = activeStep === index
                const StepIcon = step.icon
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`relative w-full text-left p-5 rounded-xl border transition-all duration-300 ${
                      isActive
                        ? "bg-card border-primary/40 shadow-lg shadow-primary/[0.05]"
                        : "bg-card/40 border-border/50 hover:border-border hover:bg-card/70"
                    }`}
                  >
                    {/* Active indicator bar */}
                    {isActive && (
                      <div className="absolute left-0 top-4 bottom-4 w-1 rounded-full bg-primary" />
                    )}

                    <div className="flex items-start gap-4">
                      {/* Step icon */}
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted/50 text-muted-foreground"
                        }`}
                      >
                        <StepIcon className="h-5 w-5" />
                      </div>

                      {/* Step content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <span
                            className={`text-xs font-bold uppercase tracking-widest ${
                              isActive ? "text-primary" : "text-muted-foreground/60"
                            }`}
                          >
                            Paso {step.number}
                          </span>
                        </div>
                        <h4
                          className={`font-semibold mb-1 transition-colors ${
                            isActive ? "text-foreground" : "text-foreground/80"
                          }`}
                        >
                          {step.title}
                        </h4>

                        {/* Expandable description */}
                        <div
                          className={`overflow-hidden transition-all duration-300 ${
                            isActive ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
                          }`}
                        >
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                          <div className="flex items-center gap-2 mt-3 text-xs text-primary font-medium">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{step.detail}</span>
                          </div>
                        </div>
                      </div>

                      {/* Chevron */}
                      <ChevronRight
                        className={`h-5 w-5 shrink-0 mt-1 transition-transform duration-300 ${
                          isActive
                            ? "rotate-90 text-primary"
                            : "text-muted-foreground/40"
                        }`}
                      />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Step progress dots */}
            <div className="flex items-center gap-2 mt-6 px-2">
              {steps.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeStep === index
                      ? "w-8 bg-primary"
                      : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Ir al paso ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA area */}
        <div className="relative rounded-2xl overflow-hidden border border-primary/20 bg-gradient-to-r from-card via-primary/[0.06] to-card">
          {/* Decorative grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.62 0.14 120) 1px, transparent 1px), linear-gradient(90deg, oklch(0.62 0.14 120) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative flex flex-col lg:flex-row items-center gap-8 p-8 lg:p-12">
            {/* Left content */}
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-balance">
                {"Listo para renovar tu juego?"}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-lg">
                {"El proceso es 100% online y toma menos de 5 minutos. Elige tu pala nueva, s\u00fabenos los datos de la usada y nosotros hacemos el resto."}
              </p>

              {/* Trust points */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5 justify-center lg:justify-start">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Zap className="h-4 w-4 text-primary" />
                  <span>{"Evaluaci\u00f3n instant\u00e1nea"}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Heart className="h-4 w-4 text-primary" />
                  <span>Sin letra chiquita</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <PackageCheck className="h-4 w-4 text-primary" />
                  <span>{"Env\u00edo incluido"}</span>
                </div>
              </div>
            </div>

            {/* Right CTA */}
            <div className="flex flex-col items-center gap-3 shrink-0">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-10 h-14 font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
              >
                Comenzar Intercambio
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-xs text-muted-foreground">
                {"M\u00e1s de 200 jugadores ya lo hicieron"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
