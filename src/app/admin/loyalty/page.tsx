import prisma from "@/lib/prisma"
import Badge from "@/components/ui/Badge"
export const dynamic = 'force-dynamic'

import { Crown, Users } from "lucide-react"

async function getLoyaltyData() {
  const users = await prisma.user.findMany({
    include: {
      loyaltyPoints: true,
      _count: { select: { orders: true } },
    },
    orderBy: { createdAt: "desc" },
  })
  return users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    orders: u._count.orders,
    points: u.loyaltyPoints?.points || 0,
    stamps: u.loyaltyPoints?.stamps || 0,
    totalEarned: u.loyaltyPoints?.totalEarned || 0,
  }))
}

export default async function LoyaltyAdminPage() {
  const users = await getLoyaltyData()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Crown className="w-7 h-7 text-espresso-400" />
        <div>
          <h1 className="text-2xl font-serif font-700">Programa de Lealtad</h1>
          <p className="text-stone-400 font-sans text-sm">{users.length} miembros registrados</p>
        </div>
      </div>

      <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-x-auto">
        <table className="w-full text-sm font-sans min-w-[600px]">
          <thead>
            <tr className="border-b border-stone-800 text-stone-400">
              <th className="text-left px-4 py-3 font-500">Miembro</th>
              <th className="text-right px-4 py-3 font-500">Puntos</th>
              <th className="text-right px-4 py-3 font-500">Sellos</th>
              <th className="text-right px-4 py-3 font-500">Pedidos</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-stone-800/50 hover:bg-stone-800/30 transition-colors">
                <td className="px-4 py-3">
                  <p className="text-white font-500">{u.name || "—"}</p>
                  <p className="text-stone-500 text-xs">{u.email}</p>
                </td>
                <td className="px-4 py-3 text-right text-white">{u.points}</td>
                <td className="px-4 py-3 text-right text-white">{u.stamps}/10</td>
                <td className="px-4 py-3 text-right text-stone-300">{u.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <div className="p-12 text-center text-stone-500 font-sans">
            <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
            No hay miembros registrados.
          </div>
        )}
      </div>
    </div>
  )
}
