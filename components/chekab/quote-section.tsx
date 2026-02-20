import Image from "next/image"

export function QuoteSection() {
  return (
    <section className="pt-8 pb-20 lg:pt-10 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card aspect-[16/6] min-h-[320px] md:min-h-[420px]">
          <Image
            src="/images/paquito.jpg"
            alt="Jugador de padel profesional"
            fill
            className="object-cover object-center md:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-background/20" />
          <div className="absolute inset-y-0 right-0 w-[38%] bg-gradient-to-l from-background/70 via-background/35 to-transparent blur-sm" />

          <div className="relative z-10 flex h-full items-center justify-center px-6 md:px-12 text-center">
            <div className="max-w-4xl">
              <svg className="mx-auto mb-6 h-10 w-10 text-primary/50" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-6 text-balance italic">
                {'"Las palas son la extensi\u00f3n de tu brazo. La diferencia est\u00e1 en elegir la correcta."'}
              </blockquote>
              <cite className="not-italic">
                <span className="text-primary font-semibold text-lg">{"\"Paquito\" Navarro"}</span>
                <span className="block text-sm text-muted-foreground mt-1">Jugador Profesional de Padel</span>
              </cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
