"use client"

import { create } from "zustand"
import type { CartItemConfig, SelectedModifier } from "@/types"
import { generateCartItemId, IGV_RATE } from "@/lib/utils"

interface POSStore {
  items: CartItemConfig[]
  ticketNumber: number
  orderType: "DINE_IN" | "PICKUP"
  discountType: "percent" | "fixed"
  discountValue: number

  addItem: (item: Omit<CartItemConfig, "id">) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, qty: number) => void
  setOrderType: (type: "DINE_IN" | "PICKUP") => void
  setDiscount: (type: "percent" | "fixed", value: number) => void
  clearTicket: () => void
  nextTicket: () => void

  subtotal: () => number
  discountAmount: () => number
  igv: () => number
  total: () => number
  totalItems: () => number
}

export const usePOSStore = create<POSStore>()((set, get) => ({
  items: [],
  ticketNumber: 1,
  orderType: "DINE_IN",
  discountType: "fixed",
  discountValue: 0,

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

  setOrderType: (type) => set({ orderType: type }),

  setDiscount: (type, value) =>
    set({ discountType: type, discountValue: value }),

  clearTicket: () =>
    set({ items: [], discountType: "fixed", discountValue: 0 }),

  nextTicket: () =>
    set((state) => ({
      items: [],
      ticketNumber: state.ticketNumber + 1,
      discountType: "fixed",
      discountValue: 0,
    })),

  subtotal: () =>
    get().items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),

  discountAmount: () => {
    const st = get().subtotal()
    if (get().discountType === "percent") {
      return st * (get().discountValue / 100)
    }
    return Math.min(get().discountValue, st)
  },

  igv: () => (get().subtotal() - get().discountAmount()) * IGV_RATE,

  total: () =>
    get().subtotal() - get().discountAmount() + get().igv(),

  totalItems: () =>
    get().items.reduce((sum, i) => sum + i.quantity, 0),
}))
