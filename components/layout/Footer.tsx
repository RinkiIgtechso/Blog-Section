import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
                <span className="text-lg font-bold text-primary-foreground">R</span>
              </div>
              <span className="text-xl font-semibold">RENO</span>
            </div>
            <p className="text-sm text-secondary-foreground/80 italic">
              La solución completa de gestión de flotillas para negocios modernos.
            </p>
            <div className="space-y-1 text-sm">
              <p>contacto@renofms.com</p>
              <p>1111b South Governors Ave STE 29107 Dover, DE</p>
              <p>19904 US</p>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Producto</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/features"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Características
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Precios
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Casos de Estudio
                </Link>
              </li>
              <li>
                <Link
                  href="/industry"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Industria
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Empresa</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/product"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Producto
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/faqs"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Términos de Servicio
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Icons & Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-secondary-foreground/20 pt-8 md:flex-row">
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
          <p className="text-sm text-secondary-foreground/60">© 2025 RENO FMS. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
