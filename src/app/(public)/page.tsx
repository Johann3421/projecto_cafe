import Link from "next/link"
import { ArrowRight, Clock, MapPin, Star, Coffee } from "lucide-react"
import Button from "@/components/ui/Button"
import LoyaltyCard from "@/components/public/LoyaltyCard"
import { generateShopJsonLd } from "@/lib/seo"
import { CoffeeCupHero, BrewMethodsSection, BeanOrbitBackground } from "@/components/three/ThreeWrappers"

export default function HomePage() {
  const jsonLd = generateShopJsonLd()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-bark-900 via-espresso-900 to-bark-800">
        <div className="absolute inset-0 opacity-5 bg-[url('/grain.svg')] bg-repeat" />
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center py-20">
          <div className="space-y-6 z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-espresso-500/20 text-espresso-300 text-sm font-sans font-500">
              Café de Especialidad • Huánuco, Perú
            </span>
            <h1 className="text-display-hero text-cream-50 leading-tight">
              Cada taza cuenta una <span className="text-espresso-400">historia de origen</span>
            </h1>
            <p className="text-lg text-cream-200/80 font-sans max-w-lg">
              Granos cultivados a más de 1,600 msnm en las montañas de Huánuco, tostados y preparados
              con métodos artesanales para despertar todos tus sentidos.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/menu">
                <Button size="lg">
                  Ver Menú <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/order">
                <Button variant="outline" size="lg" className="border-cream-50/20 text-cream-50 hover:bg-cream-50/10">
                  Ordenar Ahora
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-6 text-cream-200/60 text-sm font-sans pt-2">
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Lun-Sáb 7am–9pm</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Jr. 2 de Mayo 1045</span>
            </div>
          </div>
          <CoffeeCupHero />
        </div>
      </section>

      {/* Nuestro Origen */}
      <section className="py-24 bg-cream-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm text-espresso-500 font-sans font-500 tracking-wider uppercase">Nuestro Origen</span>
            <h2 className="text-h1-portal mt-2 text-bark-900">Del campo a tu taza</h2>
            <p className="text-body-feature text-bark-600 mt-4">
              Trabajamos directamente con agricultores de Huánuco, asegurando comercio justo
              y la más alta calidad en cada grano.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🌱", title: "Cultivo Sostenible", desc: "Granos de altura cultivados bajo sombra en fincas familiares de Huánuco a +1,600 msnm." },
              { icon: "🔥", title: "Tueste Artesanal", desc: "Perfiles de tueste desarrollados para resaltar las notas únicas de cada origen y variedad." },
              { icon: "☕", title: "Preparación Experta", desc: "Baristas certificados con métodos que honran el trabajo detrás de cada grano." },
            ].map((item) => (
              <div key={item.title} className="text-center p-8 rounded-2xl bg-white shadow-warm hover:shadow-warm-hover transition-shadow">
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3 className="font-serif font-700 text-lg text-bark-900">{item.title}</h3>
                <p className="text-bark-600 font-sans text-sm mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Métodos de Preparación */}
      <section className="py-24 bg-bark-900 text-cream-50">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-sm text-espresso-400 font-sans font-500 tracking-wider uppercase">Métodos</span>
            <h2 className="text-h1-portal text-cream-50">Preparado con dedicación</h2>
            <p className="text-cream-200/70 font-sans">
              Cada método de preparación revela diferentes notas y matices del grano. 
              Elige el tuyo y descubre una experiencia sensorial única.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {["V60", "Chemex", "Aeropress", "Espresso", "Cold Brew"].map((m) => (
                <span key={m} className="px-3 py-1.5 rounded-full bg-stone-800 text-cream-200 text-sm font-sans">
                  {m}
                </span>
              ))}
            </div>
          </div>
          <BrewMethodsSection />
        </div>
      </section>

      {/* Order Ahead CTA */}
      <section className="py-24 bg-espresso-500 relative overflow-hidden">
        <BeanOrbitBackground />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-h1-portal text-white mb-4">Ordena desde cualquier lugar</h2>
          <p className="text-cream-100/80 font-sans max-w-lg mx-auto mb-8">
            Personaliza tu bebida, elige tu hora de recojo y evita la espera. 
            Tu café listo cuando llegas.
          </p>
          <Link href="/menu">
            <Button size="lg" variant="secondary" className="bg-white text-espresso-600 hover:bg-cream-100">
              <Coffee className="w-5 h-5" /> Ordenar Ahora
            </Button>
          </Link>
        </div>
      </section>

      {/* Programa de Lealtad */}
      <section className="py-24 bg-cream-50">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-sm text-espresso-500 font-sans font-500 tracking-wider uppercase">Lealtad</span>
            <h2 className="text-h1-portal text-bark-900">Tu lealtad tiene recompensa</h2>
            <p className="text-bark-600 font-sans">
              Acumula sellos con cada compra y canjéalos por bebidas gratis, 
              descuentos exclusivos y experiencias especiales.
            </p>
            <ul className="space-y-3 font-sans text-sm">
              {[
                "1 sello por cada compra mayor a S/ 10",
                "10 sellos = 1 bebida gratis",
                "Acumula puntos canjeables por descuentos",
                "Beneficios exclusivos para miembros",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-bark-700">
                  <Star className="w-4 h-4 text-espresso-500 fill-espresso-500" /> {item}
                </li>
              ))}
            </ul>
            <Link href="/loyalty">
              <Button variant="outline">Conocer más <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
          <div className="flex justify-center">
            <LoyaltyCard
              loyalty={{
                id: "demo",
                points: 450,
                stamps: 6,
                totalEarned: 600,
                totalRedeemed: 150,
                userId: "demo",
              }}
              userName="Miembro Origen"
            />
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-h1-portal text-bark-900 mb-6">Más que un café</h2>
          <p className="text-bark-600 font-sans text-lg leading-relaxed">
            Origen Coffee nació de la pasión por el café peruano de especialidad. 
            Nuestro compromiso es conectar a los amantes del café con el trabajo
            de los agricultores de Huánuco, ofreciendo una experiencia que honra 
            cada paso del viaje del grano.
          </p>
          <Link href="/about" className="inline-block mt-8">
            <Button variant="outline">Nuestra Historia <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        </div>
      </section>
    </>
  )
}
