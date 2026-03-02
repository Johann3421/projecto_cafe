import prisma from "@/lib/prisma"
import Badge from "@/components/ui/Badge"
import { formatPrice } from "@/lib/utils"
import { Clock, Check, X, Package } from "lucide-react"

export const dynamic = 'force-dynamic'

async function getOrders() {
  return prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: {
      items: { include: { product: true } },
      user: { select: { name: true, email: true } },
    },
  })
}

const statusConfig: Record<string, { label: string; variant: "info" | "warning" | "success" | "error" | "default" }> = {
  PENDING: { label: "Pendiente", variant: "warning" },
  PREPARING: { label: "Preparando", variant: "info" },
  READY: { label: "Listo", variant: "success" },
  COMPLETED: { label: "Completado", variant: "default" },
  CANCELLED: { label: "Cancelado", variant: "error" },
}

export default async function OrdersPage() {
  const orders = await getOrders()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-700">Pedidos</h1>
        <p className="text-stone-400 font-sans text-sm">Últimos 100 pedidos</p>
      </div>

      <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-x-auto">
        <table className="w-full text-sm font-sans min-w-[700px]">
          <thead>
            <tr className="border-b border-stone-800 text-stone-400">
              <th className="text-left px-4 py-3 font-500">Código</th>
              <th className="text-left px-4 py-3 font-500">Cliente</th>
              <th className="text-left px-4 py-3 font-500">Productos</th>
              <th className="text-right px-4 py-3 font-500">Total</th>
              <th className="text-center px-4 py-3 font-500">Tipo</th>
              <th className="text-center px-4 py-3 font-500">Estado</th>
              <th className="text-right px-4 py-3 font-500">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const sc = statusConfig[order.status] || statusConfig.PENDING
              return (
                <tr key={order.id} className="border-b border-stone-800/50 hover:bg-stone-800/30 transition-colors">
                  <td className="px-4 py-3">
                    <span className="font-mono font-600 text-espresso-400">{order.orderCode}</span>
                  </td>
                  <td className="px-4 py-3 text-stone-300">
                    {order.customerName || order.user?.name || "—"}
                  </td>
                  <td className="px-4 py-3 text-stone-400 max-w-[200px] truncate">
                    {order.items.map((i) => `${i.quantity}x ${i.product.name}`).join(", ")}
                  </td>
                  <td className="px-4 py-3 text-right text-white font-500">
                    {formatPrice(order.total.toNumber())}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant="default">
                      {order.orderType === "PICKUP" ? <Package className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {order.orderType === "PICKUP" ? "Llevar" : order.orderType === "DINE_IN" ? "Local" : "Delivery"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={sc.variant}>{sc.label}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right text-stone-400">
                    {new Date(order.createdAt).toLocaleDateString("es-PE", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div className="p-12 text-center text-stone-500 font-sans">No hay pedidos aún.</div>
        )}
      </div>
    </div>
  )
}
