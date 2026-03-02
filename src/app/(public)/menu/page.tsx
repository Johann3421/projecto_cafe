import { Metadata } from "next"
import prisma from "@/lib/prisma"
import ProductCard from "@/components/public/ProductCard"
import { generatePageMetadata } from "@/lib/seo"

export const dynamic = 'force-dynamic'

export const metadata: Metadata = generatePageMetadata({
  title: "Menú",
  description: "Explora nuestro menú de cafés de especialidad, bebidas artesanales, postres y más.",
  path: "/menu",
})

async function getCategories() {
  return prisma.category.findMany({
    orderBy: { position: "asc" },
    include: {
      products: {
        where: { available: true },
        orderBy: { position: "asc" },
        include: {
          category: true,
          modifierGroups: {
            include: { modifiers: { orderBy: { position: "asc" } } },
            orderBy: { position: "asc" },
          },
        },
      },
    },
  })
}

export default async function MenuPage() {
  const categories = await getCategories()

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <section className="bg-bark-900 text-cream-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-h1-portal">Nuestro Menú</h1>
          <p className="text-cream-200/70 font-sans mt-2 max-w-lg mx-auto">
            Café de especialidad, bebidas artesanales y acompañamientos preparados con los mejores ingredientes.
          </p>
        </div>
      </section>

      {/* Category Navigation */}
      <nav className="sticky top-16 z-30 bg-cream-50/90 backdrop-blur-md border-b border-cream-200">
        <div className="container mx-auto px-4 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 py-3">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.slug}`}
                className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-sans font-500 text-bark-700 bg-white shadow-sm hover:bg-espresso-50 hover:text-espresso-600 transition-colors"
              >
                {cat.icon} {cat.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Products by Category */}
      <div className="container mx-auto px-4 py-12 space-y-16">
        {categories.map((category) => (
          <section key={category.id} id={category.slug}>
            <div className="mb-6">
              <h2 className="text-h2-portal text-bark-900">
                {category.icon} {category.name}
              </h2>
              {category.description && (
                <p className="text-bark-600 font-sans text-sm mt-1">{category.description}</p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {category.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={{
                    id: product.id,
                    name: product.name,
                    slug: product.slug,
                    description: product.description,
                    shortDesc: product.shortDesc,
                    basePrice: product.basePrice.toNumber(),
                    image: product.image,
                    available: product.available,
                    featured: product.featured,
                    isVegan: product.isVegan,
                    isGlutenFree: product.isGlutenFree,
                    origin: product.origin,
                    category: {
                      id: product.category.id,
                      name: product.category.name,
                      slug: product.category.slug,
                      icon: product.category.icon,
                    },
                  }}
                />
              ))}
            </div>
            {category.products.length === 0 && (
              <p className="text-center text-bark-400 font-sans py-8">No hay productos disponibles en esta categoría.</p>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
