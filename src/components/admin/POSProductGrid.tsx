"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import { Search } from "lucide-react"
import { cn, formatPrice } from "@/lib/utils"
import { usePOSStore } from "@/store/pos"
import type { Product, Category } from "@/types"

interface POSProductGridProps {
  categories: (Category & { products: Product[] })[]
  onLongPress?: (product: Product) => void
}

export default function POSProductGrid({ categories, onLongPress }: POSProductGridProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id || "")
  const [search, setSearch] = useState("")
  const addItem = usePOSStore((s) => s.addItem)

  const allProducts = useMemo(
    () => categories.flatMap((c) => c.products.map((p) => ({ ...p, category: c }))),
    [categories]
  )

  const filteredProducts = useMemo(() => {
    if (search.trim()) {
      return allProducts.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    }
    return allProducts.filter((p) => p.categoryId === activeCategory)
  }, [search, activeCategory, allProducts])

  const handleQuickAdd = (product: Product) => {
    // Find default modifiers
    const defaultMods = product.modifierGroups?.flatMap((g) =>
      g.modifiers
        .filter((m) => m.isDefault && m.available)
        .map((m) => ({
          modifierId: m.id,
          name: m.name,
          groupName: g.name,
          priceAdjustment: Number(m.priceAdjustment),
        }))
    ) || []

    const modsTotal = defaultMods.reduce((sum, m) => sum + m.priceAdjustment, 0)

    addItem({
      productId: product.id,
      name: product.name,
      image: product.image || "",
      basePrice: Number(product.basePrice),
      selectedModifiers: defaultMods,
      unitPrice: Number(product.basePrice) + modsTotal,
      quantity: 1,
      notes: "",
    })
  }

  let pressTimer: ReturnType<typeof setTimeout>

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="sticky top-0 z-10 bg-stone-950 pb-3 px-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar producto..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm font-sans placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-espresso-500"
          />
        </div>
      </div>

      {/* Category Tabs */}
      {!search && (
        <div className="flex gap-2 overflow-x-auto pb-3 px-1 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-sm font-500 whitespace-nowrap transition-colors shrink-0",
                activeCategory === cat.id
                  ? "bg-espresso-500 text-white"
                  : "bg-stone-800 text-stone-400 hover:bg-stone-700"
              )}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto px-1">
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-2">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => handleQuickAdd(product)}
              onMouseDown={() => {
                pressTimer = setTimeout(() => {
                  onLongPress?.(product)
                }, 300)
              }}
              onMouseUp={() => clearTimeout(pressTimer)}
              onMouseLeave={() => clearTimeout(pressTimer)}
              onTouchStart={() => {
                pressTimer = setTimeout(() => {
                  onLongPress?.(product)
                }, 300)
              }}
              onTouchEnd={() => clearTimeout(pressTimer)}
              disabled={!product.available}
              className={cn(
                "relative rounded-xl overflow-hidden aspect-square bg-stone-800 group",
                "active:scale-95 transition-transform duration-75",
                !product.available && "opacity-40"
              )}
            >
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="120px"
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl">
                  ☕
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2">
                <p className="text-white text-xs font-sans font-600 leading-tight line-clamp-2">
                  {product.name}
                </p>
                <p className="text-cream-300 text-[10px] font-sans font-500 mt-0.5">
                  {formatPrice(Number(product.basePrice))}
                </p>
              </div>
              {!product.available && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                  <span className="text-red-400 text-xs font-600 font-sans bg-red-900/50 px-2 py-1 rounded">
                    AGOTADO
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
