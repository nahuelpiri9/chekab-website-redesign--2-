"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star, ArrowRight } from "lucide-react"

interface Product {
  id: number
  name: string
  brand: string
  image: string
  imageClassName?: string
  price: number
  originalPrice?: number
  rating: number
  badge?: string
  badgeColor?: string
  isNew?: boolean
}

const products: Product[] = [
  {
    id: 1,
    name: "AT10 Genius 18K",
    brand: "NOX",
    image: "/images/at10-luxury-genius-18k-alum-2025-6075b3a50af5f898f217587385265948-1024-1024.png",
    imageClassName: "object-contain object-center scale-[0.9]",
    price: 8494,
    originalPrice: 9955,
    rating: 4.8,
    badge: "Nuevo",
    isNew: true,
  },
  {
    id: 2,
    name: "Vertex 04 2025",
    brand: "Bullpadel",
    image: "/images/10540_960x960_crop_center-a9dfb82897ee63095b17289283942899-1024-1024.png",
    imageClassName: "object-contain object-center scale-[0.9]",
    price: 5849,
    originalPrice: 6495,
    rating: 4.7,
    badge: "-10%",
  },
  {
    id: 3,
    name: "Metalbone Ctrl 3.3",
    brand: "adidas",
    image: "/images/Metalbone_CTRL_3.3_ADRK1CA0U0012F_FRONT-1.png",
    imageClassName: "object-contain object-center scale-[0.88]",
    price: 4049,
    originalPrice: 4995,
    rating: 4.9,
    badge: "-19%",
  },
  {
    id: 4,
    name: "Extreme Pro 2024",
    brand: "HEAD",
    image: "/images/pala-head.jpg.png",
    imageClassName: "object-contain object-center scale-[0.82]",
    price: 3495,
    originalPrice: 3995,
    rating: 4.6,
    badge: "-12%",
  },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
  }).format(price)
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative rounded-lg bg-card border border-border overflow-hidden hover:border-primary/40 transition-all duration-300">
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <Badge
            className={`${
              product.isNew
                ? "bg-primary text-primary-foreground"
                : "bg-destructive text-destructive-foreground"
            } text-xs font-bold px-2.5 py-0.5`}
          >
            {product.badge}
          </Badge>
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-square bg-secondary/50 overflow-hidden p-4">
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          fill
          className={
            product.imageClassName ??
            "object-contain object-center"
          }
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-1">
          {product.brand}
        </p>
        <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-2">
          {product.brand} {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-muted-foreground/30"
              }`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">{product.rating}</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-bold text-foreground">
            {formatPrice(product.price)}
            <span className="text-xs font-normal text-muted-foreground ml-1">MXN</span>
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* CTA */}
        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Comprar
        </Button>
      </div>
    </div>
  )
}

export function ProductsSection() {
  return (
    <section id="productos" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">Recomendados</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              {"Las Palas Que Est\u00e1n Rompiendo la Cancha"}
            </h2>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-secondary font-medium self-start md:self-auto">
            {"Ver toda la colecci\u00f3n"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Mobile selector / Desktop grid */}
        <div className="-mx-1 flex gap-4 overflow-x-auto px-1 pb-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4" aria-label="Selector de palas">
          {products.map((product) => (
            <article key={product.id} className="snap-center shrink-0 w-[84vw] max-w-[360px] md:w-auto md:max-w-none md:shrink">
              <ProductCard product={product} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
