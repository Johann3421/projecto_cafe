"use client"

import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react"
import { useCartStore } from "@/store/cart"
import Button from "@/components/ui/Button"
import Stepper from "@/components/ui/Stepper"
import { formatPrice } from "@/lib/utils"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore()
  const subtotal = useCartStore((s) => s.subtotal())
  const igv = useCartStore((s) => s.igv())
  const total = useCartStore((s) => s.total())
  const totalItems = useCartStore((s) => s.totalItems())

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-bark/40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-white shadow-cup transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-cream-200">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-espresso-500" />
            <h2 className="font-sans text-lg font-600 text-bark">
              Tu pedido ({totalItems})
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-cream-100">
            <X className="w-5 h-5 text-steam-600" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-12 h-12 text-cream-300 mx-auto mb-3" />
              <p className="font-sans text-sm text-steam-600">Tu carrito está vacío</p>
              <p className="font-sans text-xs text-steam-400 mt-1">
                Explora nuestro menú y añade tus favoritos
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-3 p-3 rounded-xl bg-cream-50 border border-cream-200">
                <div className="flex-1 min-w-0">
                  <h4 className="font-sans text-sm font-600 text-bark truncate">
                    {item.name}
                  </h4>
                  {item.selectedModifiers.length > 0 && (
                    <p className="text-xs text-steam-600 font-sans mt-0.5 truncate">
                      {item.selectedModifiers.map((m) => m.name).join(" · ")}
                    </p>
                  )}
                  {item.notes && (
                    <p className="text-xs text-steam-400 font-sans italic mt-0.5 truncate">
                      &quot;{item.notes}&quot;
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    <Stepper
                      value={item.quantity}
                      onChange={(qty) => updateQuantity(item.id, qty)}
                      min={0}
                      size="sm"
                    />
                    <span className="font-sans text-sm font-600 text-espresso-500">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="self-start p-1.5 rounded-lg hover:bg-red-50 text-steam-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-cream-200 p-4 space-y-3">
            <div className="space-y-1.5 font-sans text-sm">
              <div className="flex justify-between text-steam-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-steam-600">
                <span>IGV (18%)</span>
                <span>{formatPrice(igv)}</span>
              </div>
              <div className="flex justify-between text-bark font-600 text-base pt-1 border-t border-cream-200">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Link href="/order" onClick={onClose}>
              <Button className="w-full" size="lg">
                Continuar <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <button
              onClick={clearCart}
              className="w-full text-center text-xs text-steam-400 hover:text-red-500 font-sans transition-colors"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </div>
    </>
  )
}
