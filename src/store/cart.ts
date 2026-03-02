"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItemConfig, SelectedModifier } from "@/types"
import { generateCartItemId, IGV_RATE } from "@/lib/utils"

interface CartStore {
  items: CartItemConfig[]
  addItem: (item: Omit<CartItemConfig, "id">) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, qty: number) => void
  updateNotes: (id: string, notes: string) => void
  clearCart: () => void
  subtotal: () => number
  igv: () => number
  total: () => number
  totalItems: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const id = generateCartItemId(
          item.productId,
          item.selectedModifiers.map((m) => m.modifierId)
        )
        set((state) => {
          const existing = state.items.find((i) => i.id === id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === id
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            }
          }
          return { items: [...state.items, { ...item, id }] }
        })
      },

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),

      updateQuantity: (id, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.id !== id)
              : state.items.map((i) =>
                  i.id === id ? { ...i, quantity: qty } : i
                ),
        })),

      updateNotes: (id, notes) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, notes } : i
          ),
        })),

      clearCart: () => set({ items: [] }),

      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),

      igv: () => get().subtotal() * IGV_RATE,

      total: () => get().subtotal() + get().igv(),

      totalItems: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: "origen-coffee-cart",
    }
  )
)
