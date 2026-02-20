import { Lightbulb, ShieldCheck, Wallet, MessageCircle, Leaf, Users } from "lucide-react"

const features = [
  {
    icon: Lightbulb,
    title: "Innovacion",
    description: "Un modelo simple y circular que transforma el mercado del padel.",
  },
  {
    icon: ShieldCheck,
    title: "Calidad Garantizada",
    description: "Solo trabajamos con las mejores marcas y modelos del mercado.",
  },
  {
    icon: Wallet,
    title: "Ahorro Inmediato",
    description: "Los jugadores obtienen valor real por su pala actual al comprar una nueva.",
  },
  {
    icon: MessageCircle,
    title: "Asesoramiento Personalizado",
    description: "Te ayudamos a elegir tu pala ideal segun tu estilo y nivel de juego.",
  },
  {
    icon: Leaf,
    title: "Sostenibilidad Deportiva",
    description: "Promovemos el uso responsable y prolongado de cada pala.",
  },
  {
    icon: Users,
    title: "Comunidad Activa",
    description: "Compartimos tu amor por el juego y mantenemos vivo el espiritu del padel mexicano.",
  },
]

export function AboutSection() {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">{"Por qu\u00e9 CheKab"}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {"Lo que te va a hacer decir \"uff\"..."}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {"Che'Kab se traduce del maya como Mano de Madera, honrando esa madera mexicana que dio origen a la primera pala de padel de la historia."}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-foreground font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
