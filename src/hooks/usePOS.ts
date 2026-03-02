"use client"

import { usePOSStore } from "@/store/pos"

export function usePOS() {
  const store = usePOSStore()
  return {
    items: store.items,
    ticketNumber: store.ticketNumber,
    orderType: store.orderType,
    discountType: store.discountType,
    discountValue: store.discountValue,
    addItem: store.addItem,
    removeItem: store.removeItem,
    updateQuantity: store.updateQuantity,
    setOrderType: store.setOrderType,
    setDiscount: store.setDiscount,
    clearTicket: store.clearTicket,
    nextTicket: store.nextTicket,
    subtotal: store.subtotal(),
    discountAmount: store.discountAmount(),
    igv: store.igv(),
    total: store.total(),
    totalItems: store.totalItems(),
  }
}
