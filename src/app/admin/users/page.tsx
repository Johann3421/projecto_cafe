import prisma from "@/lib/prisma"
import Badge from "@/components/ui/Badge"
export const dynamic = 'force-dynamic'

import { Shield, Users } from "lucide-react"

async function getUsers() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { orders: true } },
    },
  })
}

const roleLabels: Record<string, { label: string; variant: "default" | "info" | "warning" }> = {
  CUSTOMER: { label: "Cliente", variant: "default" },
  BARISTA: { label: "Barista", variant: "info" },
  ADMIN: { label: "Admin", variant: "warning" },
}

export default async function UsersPage() {
  const users = await getUsers()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Users className="w-7 h-7 text-stone-400" />
        <div>
          <h1 className="text-2xl font-serif font-700">Usuarios</h1>
          <p className="text-stone-400 font-sans text-sm">{users.length} usuarios registrados</p>
        </div>
      </div>

      <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-x-auto">
        <table className="w-full text-sm font-sans min-w-[500px]">
          <thead>
            <tr className="border-b border-stone-800 text-stone-400">
              <th className="text-left px-4 py-3 font-500">Usuario</th>
              <th className="text-center px-4 py-3 font-500">Rol</th>
              <th className="text-right px-4 py-3 font-500">Pedidos</th>
              <th className="text-right px-4 py-3 font-500">Registro</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const r = roleLabels[user.role] || roleLabels.CUSTOMER
              return (
                <tr key={user.id} className="border-b border-stone-800/50 hover:bg-stone-800/30 transition-colors">
                  <td className="px-4 py-3">
                    <p className="text-white font-500">{user.name || "—"}</p>
                    <p className="text-stone-500 text-xs">{user.email}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={r.variant}>
                      <Shield className="w-3 h-3" /> {r.label}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right text-stone-300">{user._count.orders}</td>
                  <td className="px-4 py-3 text-right text-stone-400">
                    {new Date(user.createdAt).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" })}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
