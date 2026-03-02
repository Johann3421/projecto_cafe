"use client"

import Image from "next/image"
import { Leaf, WheatOff } from "lucide-react"
import Badge from "@/components/ui/Badge"
import Button from "@/components/ui/Button"
import { formatPrice } from "@/lib/utils"

interface ProductCardProduct {
  id: string
  name: string
  slug: string
  description: string
  shortDesc?: string | null
  basePrice: number
  image: string | null
  available: boolean
  featured?: boolean
  isVegan: boolean
  isGlutenFree: boolean
  origin?: string | null
  category?: { id: string; name: string; slug: string; icon: string | null }
  modifierGroups?: { id: string; name: string }[]
  [key: string]: unknown
}

interface ProductCardProps {
  product: ProductCardProduct
  onCustomize?: (product: ProductCardProduct) => void
}

export default function ProductCard({ product, onCustomize }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-warm hover:shadow-warm-hover transition-shadow duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-cream-100">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            quality={90}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-cream-200">
            <span className="text-4xl">☕</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {product.isVegan && (
            <Badge variant="vegan">
              <Leaf className="w-3 h-3" /> Vegano
            </Badge>
          )}
          {product.isGlutenFree && (
            <Badge variant="glutenFree">
              <WheatOff className="w-3 h-3" /> Sin Gluten
            </Badge>
          )}
        </div>

        {!product.available && (
          <div className="absolute inset-0 bg-bark/50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-600 font-sans">
              AGOTADO
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="font-sans text-lg font-600 text-bark leading-tight">
          {product.name}
        </h3>
        <p className="font-sans text-sm font-300 text-steam-600 line-clamp-2 leading-relaxed">
          {product.shortDesc || product.description}
        </p>

        {product.origin && (
          <p className="text-xs font-sans text-sage-500 font-500">
            🌱 {product.origin}
          </p>
        )}

        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-label-caption">Desde</span>
            <p className="font-sans text-lg font-700 text-espresso-500">
              {formatPrice(Number(product.basePrice))}
            </p>
          </div>
          <Button
            size="sm"
            onClick={() => onCustomize?.(product)}
            disabled={!product.available}
          >
            Personalizar
          </Button>
        </div>
      </div>
    </div>
  )
}
