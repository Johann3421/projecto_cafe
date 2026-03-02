import prisma from "@/lib/prisma"
import Link from "next/link"
import Button from "@/components/ui/Button"
import Badge from "@/components/ui/Badge"
import { Plus, Edit, Eye, EyeOff } from "lucide-react"
import { formatPrice } from "@/lib/utils"

export const dynamic = 'force-dynamic'

async function getProducts() {
  return prisma.product.findMany({
    orderBy: [{ category: { position: "asc" } }, { position: "asc" }],
    include: { category: true, _count: { select: { modifierGroups: true } } },
  })
}

export default async function AdminMenuPage() {
  const products = await getProducts()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-700">Gestión de Menú</h1>
          <p className="text-stone-400 font-sans text-sm">{products.length} productos</p>
        </div>
        <Link href="/admin/menu/new">
          <Button><Plus className="w-4 h-4" /> Nuevo Producto</Button>
        </Link>
      </div>

      <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-hidden">
        <table className="w-full text-sm font-sans">
          <thead>
            <tr className="border-b border-stone-800 text-stone-400">
              <th className="text-left px-4 py-3 font-500">Producto</th>
              <th className="text-left px-4 py-3 font-500 hidden md:table-cell">Categoría</th>
              <th className="text-right px-4 py-3 font-500">Precio</th>
              <th className="text-center px-4 py-3 font-500 hidden lg:table-cell">Modificadores</th>
              <th className="text-center px-4 py-3 font-500">Estado</th>
              <th className="text-right px-4 py-3 font-500">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-stone-800/50 hover:bg-stone-800/30 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-stone-800 flex items-center justify-center text-lg flex-shrink-0">
                      {product.image ? (
                        <img src={product.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      ) : "☕"}
                    </div>
                    <div>
                      <p className="font-500 text-white">{product.name}</p>
                      <p className="text-stone-500 text-xs truncate max-w-[200px]">{product.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-stone-300">
                  {product.category.icon} {product.category.name}
                </td>
                <td className="px-4 py-3 text-right text-white font-500">
                  {formatPrice(product.basePrice.toNumber())}
                </td>
                <td className="px-4 py-3 text-center hidden lg:table-cell text-stone-400">
                  {product._count.modifierGroups}
                </td>
                <td className="px-4 py-3 text-center">
                  <Badge variant={product.available ? "success" : "error"}>
                    {product.available ? <><Eye className="w-3 h-3" /> Activo</> : <><EyeOff className="w-3 h-3" /> Inactivo</>}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/menu/${product.id}`}>
                    <button className="p-2 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <div className="p-12 text-center text-stone-500 font-sans">
            No hay productos. Crea el primero.
          </div>
        )}
      </div>
    </div>
  )
}
