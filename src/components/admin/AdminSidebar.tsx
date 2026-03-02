"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  ShoppingCart,
  Coffee,
  Package,
  UtensilsCrossed,
  Receipt,
  Star,
  Users,
  LogOut,
  ChevronLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Role } from "@/types"

interface AdminSidebarProps {
  user?: { name: string | null; role: Role; image: string | null }
  collapsed?: boolean
  onToggle?: () => void
}

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard", roles: ["ADMIN"] },
  { href: "/admin/pos", icon: ShoppingCart, label: "POS", roles: ["ADMIN", "BARISTA"] },
  { href: "/admin/barista", icon: Coffee, label: "Barista", roles: ["ADMIN", "BARISTA"] },
  { href: "/admin/inventory", icon: Package, label: "Inventario", roles: ["ADMIN"] },
  { href: "/admin/menu", icon: UtensilsCrossed, label: "Menú", roles: ["ADMIN"] },
  { href: "/admin/orders", icon: Receipt, label: "Pedidos", roles: ["ADMIN"] },
  { href: "/admin/loyalty", icon: Star, label: "Fidelidad", roles: ["ADMIN"] },
  { href: "/admin/users", icon: Users, label: "Usuarios", roles: ["ADMIN"] },
]

export default function AdminSidebar({ user, collapsed, onToggle }: AdminSidebarProps) {
  const pathname = usePathname()
  const currentUser = user || { name: "Admin", role: "ADMIN" as Role, image: null }

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full bg-stone-900 text-white z-40 transition-all duration-200 flex flex-col",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-stone-800">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Coffee className="w-5 h-5 text-espresso-300" />
            <span className="font-sans text-sm font-600 text-white">Origen Coffee</span>
          </div>
        )}
        <button onClick={onToggle} className="p-2 rounded-lg hover:bg-stone-800 transition-colors">
          <ChevronLeft className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        {navItems
          .filter((item) => item.roles.includes(currentUser.role))
          .map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl font-sans text-sm transition-colors",
                  isActive
                    ? "bg-espresso-500/20 text-espresso-300 font-600"
                    : "text-stone-400 hover:bg-stone-800 hover:text-white"
                )}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )
          })}
      </nav>

      {/* Footer */}
      <div className="border-t border-stone-800 p-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-espresso-500 flex items-center justify-center text-sm font-600 shrink-0">
            {currentUser.name?.charAt(0) || "?"}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-500 truncate">{currentUser.name}</p>
              <p className="text-xs text-stone-500">{currentUser.role}</p>
            </div>
          )}
        </div>
        <form action="/api/auth/signout" method="post">
          <button
            type="submit"
            className={cn(
              "mt-2 flex items-center gap-2 w-full px-3 py-2 rounded-lg text-stone-400 hover:bg-stone-800 hover:text-red-400 transition-colors text-sm",
              collapsed && "justify-center"
            )}
          >
            <LogOut className="w-4 h-4" />
            {!collapsed && <span>Cerrar sesión</span>}
          </button>
        </form>
      </div>
    </aside>
  )
}
