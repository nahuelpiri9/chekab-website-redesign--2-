import Image from "next/image"

const brands = [
  { name: "NOX", src: "/images/nox_logo.webp", size: "w-20 md:w-24" },
  { name: "adidas", src: "/images/Adidas-Logo.png", size: "w-24 md:w-28" },
  { name: "Bullpadel", src: "/images/logo-bullpadel.png", size: "w-32 md:w-36" },
  { name: "HEAD", src: "/images/Head-Logo-1950.png", size: "w-28 md:w-32" },
  { name: "Siux", src: "/images/siux-logo.webp", size: "w-20 md:w-24" },
  { name: "Drop Shot", src: "/images/dropshot-logo.png", size: "w-28 md:w-32" },
  { name: "Babolat", src: "/images/babolat-logo.png", size: "w-24 md:w-28" },
  { name: "StarVie", src: "/images/starvie-logo.webp", size: "w-24 md:w-28" },
]

export function BrandsBar() {
  return (
    <section id="marcas" className="border-y border-border bg-secondary/50 py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-6 uppercase tracking-widest font-medium">
          Las mejores marcas del mundo
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className={`relative h-7 md:h-8 ${brand.size}`}
            >
              <Image
                src={brand.src}
                alt={brand.name}
                fill
                className="object-contain opacity-75 transition-opacity duration-300 hover:opacity-100 [filter:brightness(0)_invert(1)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
