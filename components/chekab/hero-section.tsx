"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Repeat } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/10540_960x960_crop_center-a9dfb82897ee63095b17289283942899-1024-1024.png"
          alt="Jugador de padel en accion"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8 py-20 lg:py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 border border-primary/30 px-4 py-1.5 text-sm text-primary mb-6">
            <Repeat className="h-3.5 w-3.5" />
            <span>Programa De Mano en Mano</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight text-balance">
            {"Domina la cancha, "}
            <span className="text-primary">{"mejora tu juego"}</span>
          </h1>

          <p className="mt-5 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
            {"Descubre nuestro cat\u00e1logo de palas premium para potencia, control y volada. Intercambia tu pala actual y ahorra en tu nueva."}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 font-semibold"
            >
              {"Ver Palas Pa' Estrenar"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-secondary hover:text-foreground text-base px-8 py-6 font-semibold"
            >
              <Repeat className="mr-2 h-5 w-5" />
              {"Intercambiar Mi Pala"}
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-12 flex gap-8 md:gap-12">
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Palas vendidas</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary">200+</p>
              <p className="text-sm text-muted-foreground">Intercambios</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary">4.9</p>
              <p className="text-sm text-muted-foreground">Calificacion</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
