"use client"

import { useCartStore } from "@/store/cart"

export function useCart() {
  const store = useCartStore()
  return {
    items: store.items,
    addItem: store.addItem,
    removeItem: store.removeItem,
    updateQuantity: store.updateQuantity,
    updateNotes: store.updateNotes,
    clearCart: store.clearCart,
    subtotal: store.subtotal(),
    igv: store.igv(),
    total: store.total(),
    totalItems: store.totalItems(),
  }
}
