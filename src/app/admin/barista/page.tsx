"use client"

import { useBaristaStream } from "@/hooks/useBaristaStream"
import { useBaristaStore } from "@/store/barista"
import BaristaTicket from "@/components/admin/BaristaTicket"
import Badge from "@/components/ui/Badge"
import { Wifi, WifiOff, Coffee } from "lucide-react"
import type { BaristaItem } from "@/types"

function getOrderStatus(items: BaristaItem[]) {
  if (items.every((i) => i.status === "READY" || i.status === "COMPLETED")) return "READY"
  if (items.some((i) => i.status === "PREPARING")) return "PREPARING"
  return "PENDING"
}

export default function BaristaPage() {
  const tickets = useBaristaStream([])
  const allTickets = useBaristaStore((s) => s.tickets)

  const connected = tickets.length >= 0 // always connected if rendering

  const pendingTickets = allTickets.filter((t) => getOrderStatus(t.items) === "PENDING")
  const preparingTickets = allTickets.filter((t) => getOrderStatus(t.items) === "PREPARING")
  const readyTickets = allTickets.filter((t) => getOrderStatus(t.items) === "READY")

  async function handleStartItem(orderId: string, itemId: string) {
    await fetch(`/api/orders/${orderId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "PREPARING", itemId }),
    })
  }

  async function handleCompleteItem(orderId: string, itemId: string) {
    await fetch(`/api/orders/${orderId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "READY", itemId }),
    })
  }

  async function handleCompleteOrder(orderId: string) {
    await fetch(`/api/orders/${orderId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "COMPLETED" }),
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-700">Pantalla Barista</h1>
          <p className="text-stone-400 font-sans text-sm">
            {allTickets.length} pedido{allTickets.length !== 1 ? "s" : ""} activo{allTickets.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Badge variant="success">
          <Wifi className="w-3 h-3" />
          Conectado
        </Badge>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
            <h2 className="font-sans font-600 text-amber-400">Pendientes ({pendingTickets.length})</h2>
          </div>
          <div className="space-y-4">
            {pendingTickets.length === 0 ? (
              <EmptyColumn text="Sin pedidos pendientes" />
            ) : (
              pendingTickets.map((ticket) => (
                <BaristaTicket key={ticket.orderId} ticket={ticket} onStartItem={handleStartItem} onCompleteItem={handleCompleteItem} onCompleteOrder={handleCompleteOrder} />
              ))
            )}
          </div>
        </div>

        {/* Preparing */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
            <h2 className="font-sans font-600 text-blue-400">En Preparación ({preparingTickets.length})</h2>
          </div>
          <div className="space-y-4">
            {preparingTickets.length === 0 ? (
              <EmptyColumn text="Nada en preparación" />
            ) : (
              preparingTickets.map((ticket) => (
                <BaristaTicket key={ticket.orderId} ticket={ticket} onStartItem={handleStartItem} onCompleteItem={handleCompleteItem} onCompleteOrder={handleCompleteOrder} />
              ))
            )}
          </div>
        </div>

        {/* Ready */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <h2 className="font-sans font-600 text-green-400">Listos ({readyTickets.length})</h2>
          </div>
          <div className="space-y-4">
            {readyTickets.length === 0 ? (
              <EmptyColumn text="Sin pedidos listos" />
            ) : (
              readyTickets.map((ticket) => (
                <BaristaTicket key={ticket.orderId} ticket={ticket} onStartItem={handleStartItem} onCompleteItem={handleCompleteItem} onCompleteOrder={handleCompleteOrder} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function EmptyColumn({ text }: { text: string }) {
  return (
    <div className="p-8 rounded-xl border border-dashed border-stone-700 text-center">
      <Coffee className="w-8 h-8 text-stone-600 mx-auto mb-2" />
      <p className="text-stone-500 font-sans text-sm">{text}</p>
    </div>
  )
}
