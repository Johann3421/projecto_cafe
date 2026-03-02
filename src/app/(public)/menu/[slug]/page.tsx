import { notFound } from "next/navigation"
import { Metadata } from "next"
import prisma from "@/lib/prisma"
import Button from "@/components/ui/Button"
import Badge from "@/components/ui/Badge"
import { Clock, Leaf, Wheat, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"
import { generatePageMetadata } from "@/lib/seo"

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

async function getProduct(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      modifierGroups: {
        include: { modifiers: { orderBy: { position: "asc" } } },
        orderBy: { position: "asc" },
      },
    },
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) return {}
  return generatePageMetadata({
    title: product.name,
    description: product.description,
    path: `/menu/${product.slug}`,
  })
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) notFound()

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="container mx-auto px-4 py-12">
        <Link href="/menu" className="inline-flex items-center gap-1 text-espresso-600 font-sans text-sm mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Volver al menú
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="aspect-square bg-cream-100 rounded-3xl overflow-hidden">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">☕</div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <p className="text-espresso-500 font-sans text-sm font-500">{product.category.icon} {product.category.name}</p>
              <h1 className="text-h1-portal text-bark-900 mt-1">{product.name}</h1>
            </div>

            <p className="text-3xl font-serif font-700 text-espresso-600">
              {formatPrice(product.basePrice.toNumber())}
            </p>

            <p className="text-bark-600 font-sans leading-relaxed">{product.description}</p>

            <div className="flex flex-wrap gap-2">
              {product.isVegan && <Badge variant="success"><Leaf className="w-3 h-3" /> Vegano</Badge>}
              {product.isGlutenFree && <Badge variant="info"><Wheat className="w-3 h-3" /> Sin Gluten</Badge>}
              {product.featured && <Badge variant="warning">⭐ Destacado</Badge>}
              <Badge variant="default"><Clock className="w-3 h-3" /> {Math.ceil(product.prepTimeSecs / 60)} min</Badge>
              {product.calories && <Badge variant="default">{product.calories} cal</Badge>}
            </div>

            {product.origin && (
              <div className="p-4 rounded-xl bg-espresso-50 border border-espresso-100">
                <p className="text-sm font-sans font-600 text-espresso-700">🌍 Origen</p>
                <p className="text-sm text-bark-600 font-sans mt-1">{product.origin}</p>
              </div>
            )}

            {/* Modifier Groups Preview */}
            {product.modifierGroups.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-sans font-600 text-bark-900">Personaliza tu bebida</h3>
                {product.modifierGroups.map((mg) => (
                  <div key={mg.id} className="p-3 rounded-xl bg-white border border-cream-200">
                    <p className="text-sm font-500 text-bark-800 font-sans">
                      {mg.name} {mg.required && <span className="text-red-500">*</span>}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {mg.modifiers.map((m) => (
                        <span key={m.id} className="px-2.5 py-1 rounded-full bg-cream-100 text-xs font-sans text-bark-600">
                          {m.name} {m.priceAdjustment.toNumber() > 0 && `+${formatPrice(m.priceAdjustment.toNumber())}`}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Button size="lg" className="w-full">
              Agregar al Pedido — {formatPrice(product.basePrice.toNumber())}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
