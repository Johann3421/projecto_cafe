"use client"

import { useState, useEffect, useMemo } from "react"
import POSProductGrid from "@/components/admin/POSProductGrid"
import POSCart from "@/components/admin/POSCart"
import type { Product, Category } from "@/types"

export default function POSPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/products")
        if (res.ok) {
          const data = await res.json()
          setProducts(data.products || [])
          setCategories(data.categories || [])
        }
      } catch (err) {
        console.error("Error loading POS data:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Merge products into their categories for POSProductGrid
  const categoriesWithProducts = useMemo(() => {
    return categories.map((cat) => ({
      ...cat,
      products: products.filter((p) => p.categoryId === cat.id),
    }))
  }, [categories, products])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-stone-400 font-sans">Cargando POS...</div>
      </div>
    )
  }

  return (
    <div className="flex h-full gap-4 -m-4 lg:-m-6">
      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        <POSProductGrid categories={categoriesWithProducts} />
      </div>

      {/* Cart / Ticket */}
      <div className="w-[380px] flex-shrink-0 border-l border-stone-800 overflow-y-auto p-4 lg:p-6">
        <POSCart />
      </div>
    </div>
  )
}
