import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"

const footerLinks = {
  "Nuestras Marcas": ["NOX", "adidas", "Bullpadel", "HEAD", "Siux", "Drop Shot"],
  Palas: ["Potencia", "Control", "Versatilidad", "Principiantes", "Avanzados"],
  Accesorios: ["Paleteros", "Zapatillas", "Overgrips", "Muniequeras", "Pelotas"],
  Intercambio: ["Como funciona", "Condiciones", "Preguntas frecuentes"],
}

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 lg:py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CheKab%20Logotipo-03-EBKIwynJgYJq6o7fh0FSt7W5BJLQSI.png"
              alt="CheKab"
              width={140}
              height={44}
              className="h-9 w-auto mb-4"
            />
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-xs">
              {"Somos una plataforma digital dedicada a la venta e intercambio de palas de padel en Mexico. Padel pa' la vida."}
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Monterrey, NL, Mexico</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span>+52 (81) 8396 2639</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span>hola@chekab.com.mx</span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-foreground mb-4">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {"2026 CheKab. Todos los derechos reservados. Padel pa' la vida."}
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              {"T\u00e9rminos y Condiciones"}
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              {"Pol\u00edtica de Privacidad"}
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Visa</span>
              <span className="text-xs text-muted-foreground">MC</span>
              <span className="text-xs text-muted-foreground">PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
