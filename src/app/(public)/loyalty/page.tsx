import { Metadata } from "next"
import Link from "next/link"
import Button from "@/components/ui/Button"
import LoyaltyCard from "@/components/public/LoyaltyCard"
import StampGrid from "@/components/public/StampGrid"
import { generatePageMetadata } from "@/lib/seo"
import { Star, Gift, Coffee, Crown } from "lucide-react"

export const metadata: Metadata = generatePageMetadata({
  title: "Programa de Lealtad",
  description: "Acumula sellos y puntos con cada compra. Canjea por bebidas gratis y beneficios exclusivos.",
  path: "/loyalty",
})

export default function LoyaltyPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-bark-900 via-espresso-900 to-bark-800 text-cream-50 py-20">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <Crown className="w-12 h-12 text-espresso-400 mx-auto mb-4" />
          <h1 className="text-h1-portal text-cream-50">Programa Origen Rewards</h1>
          <p className="text-cream-200/70 font-sans mt-4">
            Tu lealtad tiene recompensa. Cada compra te acerca más a beneficios exclusivos.
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-h2-portal text-bark-900 text-center mb-12">¿Cómo funciona?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Coffee, title: "Compra", desc: "Ordena tu café favorito en local o por la app." },
              { icon: Star, title: "Acumula", desc: "Gana 1 sello por compra mayor a S/ 10 y puntos por cada sol." },
              { icon: Gift, title: "Canjea", desc: "10 sellos = 1 bebida gratis. Puntos por descuentos exclusivos." },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 rounded-2xl bg-white shadow-warm">
                <div className="w-14 h-14 rounded-xl bg-espresso-50 text-espresso-500 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif font-700 text-bark-900">{item.title}</h3>
                <p className="text-bark-600 font-sans text-sm mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Card */}
      <section className="py-20 bg-bark-900">
        <div className="container mx-auto px-4 max-w-4xl grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-h2-portal text-cream-50 mb-4">Tu tarjeta digital</h2>
            <p className="text-cream-200/70 font-sans mb-6">
              Accede a tu tarjeta de lealtad desde cualquier dispositivo. 
              Sin tarjetas físicas, sin complicaciones.
            </p>
            <StampGrid stamps={6} threshold={10} />
          </div>
          <div className="flex justify-center">
            <LoyaltyCard
              loyalty={{ id: "demo", points: 450, stamps: 6, totalEarned: 450, totalRedeemed: 0, userId: "demo" }}
              userName="Miembro Origen"
            />
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-20 bg-cream-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-h2-portal text-bark-900 text-center mb-12">Niveles de Membresía</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { tier: "Bronze", color: "from-amber-800 to-amber-600", points: "0-199", perks: ["1 sello por compra", "Descuentos en cumpleaños"] },
              { tier: "Gold", color: "from-yellow-600 to-amber-400", points: "200-499", perks: ["1.5x puntos", "Bebida gratis mensual", "Acceso a eventos"] },
              { tier: "Platinum", color: "from-stone-500 to-stone-300", points: "500+", perks: ["2x puntos", "Bebidas premium gratis", "Cata privada mensual", "Merchandise exclusivo"] },
            ].map((t) => (
              <div key={t.tier} className="rounded-2xl overflow-hidden bg-white shadow-warm">
                <div className={`bg-gradient-to-r ${t.color} p-4 text-white text-center`}>
                  <p className="font-serif font-700 text-lg">{t.tier}</p>
                  <p className="text-xs opacity-80">{t.points} puntos</p>
                </div>
                <ul className="p-4 space-y-2">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm font-sans text-bark-700">
                      <Star className="w-3 h-3 text-espresso-500 fill-espresso-500 flex-shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-espresso-500 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-h2-portal text-white mb-4">Únete hoy</h2>
          <p className="text-cream-100/80 font-sans mb-8 max-w-lg mx-auto">
            Crea una cuenta y comienza a acumular puntos y sellos con tu próxima compra.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="bg-white text-espresso-600 hover:bg-cream-100">
              Crear Cuenta Gratis
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
