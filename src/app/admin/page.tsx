import prisma from "@/lib/prisma"
import SalesChart from "@/components/admin/SalesChart"
import TopProductsChart from "@/components/admin/TopProductsChart"
import { DollarSign, ShoppingBag, Clock, TrendingUp } from "lucide-react"
import { formatPrice } from "@/lib/utils"

export const dynamic = 'force-dynamic'

async function getDashboardData() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [todayOrders, totalRevenue, pendingOrders, last30DaysSales, topProducts] = await Promise.all([
    prisma.order.count({ where: { createdAt: { gte: today } } }),

    prisma.order.aggregate({
      where: { createdAt: { gte: today }, status: { not: "CANCELLED" } },
      _sum: { total: true },
    }),

    prisma.order.count({
      where: { status: { in: ["PENDING", "PREPARING"] } },
    }),

    // Last 30 days sales
    prisma.$queryRaw<Array<{ date: string; total: number }>>`
      SELECT DATE("createdAt") as date, SUM(total)::float as total
      FROM "orders"
      WHERE "createdAt" >= NOW() - INTERVAL '30 days' AND status != 'CANCELLED'
      GROUP BY DATE("createdAt")
      ORDER BY date ASC
    `.catch(() => []),

    // Top products
    prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    }),
  ])

  // Get product names for top products
  const productIds = topProducts.map((p) => p.productId)
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, name: true },
  })

  const topProductsWithNames = topProducts.map((p) => {
    const product = products.find((prod) => prod.id === p.productId)
    return { name: product?.name || "Desconocido", count: p._sum.quantity || 0, revenue: 0 }
  })

  return {
    todayOrders,
    todayRevenue: totalRevenue._sum.total?.toNumber() || 0,
    pendingOrders,
    avgTicket: todayOrders > 0 ? (totalRevenue._sum.total?.toNumber() || 0) / todayOrders : 0,
    salesData: (last30DaysSales as Array<{ date: string; total: number; count: number }>).map((d) => ({
      date: new Date(d.date).toLocaleDateString("es-PE", { day: "2-digit", month: "short" }),
      sales: d.total,
      orders: d.count || 0,
    })),
    topProducts: topProductsWithNames,
  }
}

export default async function AdminDashboardPage() {
  const data = await getDashboardData()

  const kpis = [
    { label: "Pedidos Hoy", value: data.todayOrders.toString(), icon: ShoppingBag, color: "bg-blue-500/10 text-blue-400" },
    { label: "Venta del Día", value: formatPrice(data.todayRevenue), icon: DollarSign, color: "bg-green-500/10 text-green-400" },
    { label: "Ticket Promedio", value: formatPrice(data.avgTicket), icon: TrendingUp, color: "bg-purple-500/10 text-purple-400" },
    { label: "En Preparación", value: data.pendingOrders.toString(), icon: Clock, color: "bg-amber-500/10 text-amber-400" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-700">Dashboard</h1>
        <p className="text-stone-400 font-sans text-sm">Resumen del día</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-stone-900 rounded-2xl p-5 border border-stone-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-stone-400 font-sans text-sm">{kpi.label}</span>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${kpi.color}`}>
                <kpi.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-2xl font-sans font-700">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-stone-900 rounded-2xl p-6 border border-stone-800">
          <h3 className="font-sans font-600 mb-4">Ventas - Últimos 30 días</h3>
          <SalesChart data={data.salesData} />
        </div>
        <div className="bg-stone-900 rounded-2xl p-6 border border-stone-800">
          <h3 className="font-sans font-600 mb-4">Productos Top</h3>
          <TopProductsChart data={data.topProducts} />
        </div>
      </div>
    </div>
  )
}
