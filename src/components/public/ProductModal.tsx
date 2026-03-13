"use client"

import { useState, useMemo, useEffect, useCallback } from "react"
import Image from "next/image"
import Modal from "@/components/ui/Modal"
import ModifierGroup from "@/components/public/ModifierGroup"
import Stepper from "@/components/ui/Stepper"
import Button from "@/components/ui/Button"
import { formatPrice } from "@/lib/utils"
import { useCartStore } from "@/store/cart"
import { showToast } from "@/components/ui/Toast"
import type { Product, SelectedModifier } from "@/types"

interface ProductModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const resetKey = `${product?.id ?? ""}-${isOpen}`

  const getDefaults = useCallback((): Record<string, string[]> => {
    if (!product) return {}
    const defaults: Record<string, string[]> = {}
    product.modifierGroups?.forEach((group) => {
      const defaultMods = group.modifiers.filter((m) => m.isDefault && m.available)
      if (defaultMods.length > 0) {
        defaults[group.id] = defaultMods.map((m) => m.id)
      } else if (group.required && group.modifiers.length > 0) {
        const first = group.modifiers.find((m) => m.available)
        if (first) defaults[group.id] = [first.id]
      }
    })
    return defaults
  }, [product])

  const [selectedMods, setSelectedMods] = useState<Record<string, string[]>>(() => getDefaults())
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState("")
  const addItem = useCartStore((s) => s.addItem)

  // Re-initialize when product or modal state changes
  useEffect(() => {
    setSelectedMods(getDefaults())
    setQuantity(1)
    setNotes("")
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey])

  const handleModChange = (groupId: string, modifierId: string, selected: boolean) => {
    setSelectedMods((prev) => {
      const group = product?.modifierGroups?.find((g) => g.id === groupId)
      if (!group) return prev

      if (group.multiSelect) {
        const current = prev[groupId] || []
        if (selected) {
          return { ...prev, [groupId]: [...current, modifierId] }
        }
        return { ...prev, [groupId]: current.filter((id) => id !== modifierId) }
      } else {
        return { ...prev, [groupId]: selected ? [modifierId] : [] }
      }
    })
  }

  const selectedModifiers = useMemo((): SelectedModifier[] => {
    if (!product) return []
    const mods: SelectedModifier[] = []
    Object.entries(selectedMods).forEach(([groupId, modIds]) => {
      const group = product.modifierGroups?.find((g) => g.id === groupId)
      if (!group) return
      modIds.forEach((modId) => {
        const mod = group.modifiers.find((m) => m.id === modId)
        if (mod) {
          mods.push({
            modifierId: mod.id,
            name: mod.name,
            groupName: group.name,
            priceAdjustment: Number(mod.priceAdjustment),
          })
        }
      })
    })
    return mods
  }, [product, selectedMods])

  const unitPrice = useMemo(() => {
    if (!product) return 0
    const base = Number(product.basePrice)
    const modsTotal = selectedModifiers.reduce((sum, m) => sum + m.priceAdjustment, 0)
    return base + modsTotal
  }, [product, selectedModifiers])

  const totalPrice = unitPrice * quantity

  const isValid = useMemo(() => {
    if (!product) return false
    return product.modifierGroups?.every((group) => {
      if (!group.required) return true
      const selected = selectedMods[group.id] || []
      return selected.length >= Math.max(1, group.minSelect)
    }) ?? true
  }, [product, selectedMods])

  const handleAddToCart = () => {
    if (!product || !isValid) return

    addItem({
      productId: product.id,
      name: product.name,
      image: product.image || "",
      basePrice: Number(product.basePrice),
      selectedModifiers,
      unitPrice,
      quantity,
      notes,
    })

    showToast("success", `${product.name} añadido al carrito`)
    onClose()
  }

  if (!product) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} fullscreenMobile>
      <div className="flex flex-col h-full md:h-auto">
        {/* Product Image */}
        <div className="relative w-full aspect-video md:aspect-[16/9] bg-cream-100 shrink-0">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover"
              quality={90}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-cream-200">
              <span className="text-6xl">☕</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Name & Description */}
          <div>
            <h2 className="font-serif text-2xl font-700 text-bark">{product.name}</h2>
            <p className="mt-1 font-sans text-sm font-300 text-steam-600 leading-relaxed">
              {product.description}
            </p>
            {product.origin && (
              <p className="mt-2 text-xs font-sans text-sage-500 font-500">🌱 {product.origin}</p>
            )}
          </div>

          {/* Modifier Groups */}
          {product.modifierGroups?.map((group) => (
            <ModifierGroup
              key={group.id}
              group={group}
              selectedIds={selectedMods[group.id] || []}
              onChange={handleModChange}
            />
          ))}

          {/* Quantity */}
          <div className="flex items-center justify-between">
            <span className="font-sans text-base font-600 text-bark">Cantidad</span>
            <Stepper value={quantity} onChange={setQuantity} min={1} max={20} />
          </div>

          {/* Notes */}
          <div>
            <label className="text-label-caption mb-1.5 block">Notas especiales</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="ej: sin azúcar, temperatura extra caliente"
              className="w-full h-20 rounded-xl border border-cream-300 bg-white px-4 py-3 font-sans text-sm placeholder:text-steam-400 focus:outline-none focus:ring-2 focus:ring-espresso-300 resize-none"
            />
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="sticky bottom-0 border-t border-cream-200 bg-white p-4">
          <Button
            onClick={handleAddToCart}
            disabled={!isValid}
            className="w-full"
            size="lg"
          >
            Añadir {formatPrice(totalPrice)}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
