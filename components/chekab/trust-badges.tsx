import { ShieldCheck, CreditCard, RefreshCw, Truck } from "lucide-react"

const badges = [
  {
    icon: ShieldCheck,
    title: "Garantia de Calidad",
    description: "Tenemos las mejores marcas del mercado. Elegimos siempre lo mejor.",
  },
  {
    icon: CreditCard,
    title: "Pagos Seguros",
    description: "Compra facil y seguro con tarjeta Visa, Mastercard, PayPal y mas.",
  },
  {
    icon: RefreshCw,
    title: "Devoluciones Faciles",
    description: "Intercambia tu pala, cambio o devolucion en un maximo de 30 dias.",
  },
  {
    icon: Truck,
    title: "Envio a Todo Mexico",
    description: "Recibe tu pala nueva en la puerta de tu casa de forma rapida.",
  },
]

export function TrustBadges() {
  return (
    <section className="py-12 lg:py-16 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((badge) => (
            <div key={badge.title} className="text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-3">
                <badge.icon className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{badge.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
