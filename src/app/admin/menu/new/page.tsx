"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import ProductForm from "@/components/admin/ProductForm"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"
import type { Category } from "@/types"

export default function NewProductPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => setCategories(data.categories || []))
      .catch(() => {})
  }, [])

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Error")
      router.push("/admin/menu")
    } catch {
      alert("Error al crear el producto")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link href="/admin/menu" className="inline-flex items-center gap-1 text-stone-400 font-sans text-sm hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Volver al menú
      </Link>
      <h1 className="text-2xl font-serif font-700">Nuevo Producto</h1>
      <ProductForm categories={categories} onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}
