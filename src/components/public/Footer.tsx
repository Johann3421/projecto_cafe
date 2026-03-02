import Link from "next/link"
import { Coffee, MapPin, Clock, Phone, CreditCard, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-espresso-900 text-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Coffee className="w-6 h-6 text-espresso-300" />
              <span className="font-serif text-xl font-bold text-cream-50">Origen Coffee</span>
            </div>
            <p className="font-sans text-sm text-cream-300 leading-relaxed font-300">
              Granos con historia. Tazas con alma.
            </p>
            <p className="font-sans text-xs text-cream-300/60">
              Café de especialidad con granos 100% peruanos, tostado artesanal en Huánuco.
            </p>
          </div>

          {/* Horarios */}
          <div className="space-y-4">
            <h3 className="text-label-caption !text-espresso-300">Horarios</h3>
            <div className="space-y-2 text-sm font-sans font-300">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-espresso-300" />
                <span>Lun - Vie: 7:00 AM - 9:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-espresso-300" />
                <span>Sáb - Dom: 8:00 AM - 9:00 PM</span>
              </div>
            </div>
          </div>

          {/* Ubicación */}
          <div className="space-y-4">
            <h3 className="text-label-caption !text-espresso-300">Ubicación</h3>
            <div className="space-y-2 text-sm font-sans font-300">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${process.env.NEXT_PUBLIC_SHOP_LAT},${process.env.NEXT_PUBLIC_SHOP_LNG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-cream-50 transition-colors"
              >
                <MapPin className="w-4 h-4 text-espresso-300 mt-0.5 shrink-0" />
                <span>Jr. General Prado 640, Huánuco 10001, Perú</span>
              </a>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-espresso-300" />
                <span>+51 62 000 0000</span>
              </div>
            </div>
          </div>

          {/* Pagos & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-label-caption !text-espresso-300">Métodos de Pago</h3>
            <div className="flex flex-wrap gap-2">
              {["Efectivo", "Yape", "Plin", "Tarjeta"].map((m) => (
                <span key={m} className="px-3 py-1 rounded-full bg-espresso-700/50 text-xs font-sans font-500 text-cream-200">
                  {m}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <h3 className="text-label-caption !text-espresso-300 mb-2">Newsletter</h3>
              <form
                action={async (formData: FormData) => {
                  "use server"
                  // Validates email only — no real backend
                  const email = formData.get("email") as string
                  if (!email || !email.includes("@")) return
                }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="tu@email.com"
                  className="flex-1 h-10 rounded-xl bg-espresso-700/50 border border-espresso-700 px-3 text-sm text-cream-100 placeholder:text-cream-300/40 focus:outline-none focus:ring-1 focus:ring-espresso-300"
                />
                <button type="submit" className="h-10 px-4 rounded-xl bg-espresso-500 text-cream-50 text-sm font-500 hover:bg-espresso-300 transition-colors">
                  <Mail className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-espresso-700/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream-300/50 font-sans">
          <p>© {new Date().getFullYear()} Origen Coffee. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/menu" className="hover:text-cream-200 transition-colors">Menú</Link>
            <Link href="/about" className="hover:text-cream-200 transition-colors">Historia</Link>
            <Link href="/loyalty" className="hover:text-cream-200 transition-colors">Fidelidad</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
