import { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo"
import { MapPin, Clock, Phone, Mail, Award, Users, Heart } from "lucide-react"
import OriginMapSection from "@/components/public/OriginMapSection"

export const metadata: Metadata = generatePageMetadata({
  title: "Nosotros",
  description: "Conoce la historia de Origen Coffee, nuestra misión y nuestro compromiso con el café peruano de especialidad.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero */}
      <section className="bg-bark-900 text-cream-50 py-24">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-display-hero text-cream-50">Nuestra Historia</h1>
          <p className="text-cream-200/70 font-sans mt-4 text-lg">
            Origen Coffee nació de la pasión por el café peruano de especialidad y el deseo
            de conectar cada taza con la tierra que la hizo posible.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose prose-lg font-sans text-bark-700 mx-auto space-y-6">
            <p>
              En las montañas de Huánuco, a más de 1,600 metros sobre el nivel del mar,
              crecen algunos de los mejores granos de café del mundo. Nuestro viaje comenzó
              con una simple pregunta: ¿por qué el mejor café peruano se exporta mientras
              localmente tomamos café de baja calidad?
            </p>
            <p>
              Decidimos cambiar eso. Trabajamos directamente con agricultores locales,
              pagando precios justos y asegurando prácticas sostenibles. Cada grano
              es seleccionado a mano, tostado con cuidado y preparado con métodos
              que honran el trabajo detrás de cada cosecha.
            </p>
            <p>
              Hoy, Origen Coffee es más que una cafetería. Es un punto de encuentro
              donde la comunidad se conecta con el café de su tierra, donde cada taza
              cuenta la historia de un agricultor, de una finca, de un origen.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-h1-portal text-bark-900 text-center mb-12">Nuestros Valores</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Pasión por el Origen", desc: "Cada grano tiene una historia. Nos aseguramos de que llegue a tu taza." },
              { icon: Users, title: "Comercio Directo", desc: "Relaciones justas y transparentes con nuestros agricultores." },
              { icon: Award, title: "Calidad sin Compromiso", desc: "Solo café de especialidad, preparado con excelencia." },
            ].map((v) => (
              <div key={v.title} className="text-center p-6">
                <div className="w-14 h-14 rounded-xl bg-espresso-50 text-espresso-500 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif font-700 text-bark-900">{v.title}</h3>
                <p className="text-bark-600 font-sans text-sm mt-2">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Map */}
      <section className="py-20 bg-bark-900">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-h2-portal text-cream-50 text-center mb-8">Nuestros Orígenes</h2>
          <p className="text-cream-200/70 font-sans text-center max-w-lg mx-auto mb-12">
            Trabajamos con fincas en las regiones cafetaleras más importantes de Huánuco.
          </p>
          <OriginMapSection />
        </div>
      </section>

      {/* Contact / Location */}
      <section className="py-20 bg-cream-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-h2-portal text-bark-900 text-center mb-12">Visítanos</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-warm space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-espresso-500 mt-0.5" />
                <div>
                  <p className="font-sans font-600 text-bark-900">Dirección</p>
                  <p className="text-bark-600 font-sans text-sm">Jr. 2 de Mayo 1045, Huánuco, Perú</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-espresso-500 mt-0.5" />
                <div>
                  <p className="font-sans font-600 text-bark-900">Horario</p>
                  <p className="text-bark-600 font-sans text-sm">Lunes a Sábado: 7:00 AM – 9:00 PM</p>
                  <p className="text-bark-600 font-sans text-sm">Domingos: 8:00 AM – 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-espresso-500 mt-0.5" />
                <div>
                  <p className="font-sans font-600 text-bark-900">Teléfono</p>
                  <p className="text-bark-600 font-sans text-sm">+51 962 123 456</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-espresso-500 mt-0.5" />
                <div>
                  <p className="font-sans font-600 text-bark-900">Email</p>
                  <p className="text-bark-600 font-sans text-sm">hola@origencoffee.pe</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-warm h-[300px] md:h-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934.3!2d-76.242!3d-9.930!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTUnNDguMCJTIDc2wrAxNCczMS4yIlc!5e0!3m2!1ses!2spe!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
