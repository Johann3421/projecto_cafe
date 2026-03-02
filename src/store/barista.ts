"use client"

import { create } from "zustand"
import type { BaristaTicket, BaristaEvent, ItemStatus } from "@/types"

interface BaristaStore {
  tickets: BaristaTicket[]
  setTickets: (tickets: BaristaTicket[]) => void
  handleEvent: (event: BaristaEvent) => void
}

export const useBaristaStore = create<BaristaStore>()((set) => ({
  tickets: [],

  setTickets: (tickets) => set({ tickets }),

  handleEvent: (event) =>
    set((state) => {
      switch (event.type) {
        case "NEW_ORDER":
          if (!event.ticket) return state
          return { tickets: [event.ticket, ...state.tickets] }

        case "ITEM_STATUS_CHANGED":
          return {
            tickets: state.tickets.map((t) =>
              t.orderId === event.orderId
                ? {
                    ...t,
                    items: t.items.map((i) =>
                      i.itemId === event.itemId
                        ? { ...i, status: event.status as ItemStatus }
                        : i
                    ),
                  }
                : t
            ),
          }

        case "ORDER_COMPLETED":
          return {
            tickets: state.tickets.filter(
              (t) => t.orderId !== event.orderId
            ),
          }

        default:
          return state
      }
    }),
}))
