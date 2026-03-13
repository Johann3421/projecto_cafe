"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ShoppingCart, User, Menu as MenuIcon, X, Coffee } from "lucide-react"
import { useCartStore } from "@/store/cart"
import Button from "@/components/ui/Button"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const totalItems = useCartStore((s) => s.totalItems())

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0)
    return () => clearTimeout(timer)
  }, [])

  const links = [
    { href: "/menu", label: "Menú" },
    { href: "/about", label: "Nuestra Historia" },
    { href: "/loyalty", label: "Fidelidad" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-cream-50/90 backdrop-blur-md border-b border-cream-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Coffee className="w-7 h-7 text-espresso-500 group-hover:rotate-12 transition-transform" />
            <span className="font-serif text-xl font-bold text-bark tracking-tight">
              Origen Coffee
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm font-500 text-steam-600 hover:text-espresso-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link href="/order" className="relative p-2 rounded-xl hover:bg-cream-100 transition-colors">
              <ShoppingCart className="w-5 h-5 text-bark" />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-espresso-500 text-cream-50 text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link href="/login" className="hidden md:flex p-2 rounded-xl hover:bg-cream-100 transition-colors">
              <User className="w-5 h-5 text-bark" />
            </Link>

            <Link href="/order" className="hidden md:block">
              <Button size="sm">Pedir Ahora</Button>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-cream-100 transition-colors"
              aria-label="Menú"
            >
              {isOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {isOpen && (
          <div className="md:hidden fixed inset-0 top-16 z-40">
            <div className="absolute inset-0 bg-bark/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
            <div className="absolute right-0 top-0 h-full w-72 bg-cream-50 shadow-cup p-6 flex flex-col gap-6 animate-slide-in-right">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-sans text-lg font-medium text-bark-800 hover:text-espresso-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-cream-200" />
              <Link href="/login" onClick={() => setIsOpen(false)} className="font-sans text-lg font-medium text-bark-800">
                Iniciar Sesión
              </Link>
              <Link href="/order" onClick={() => setIsOpen(false)}>
                <Button className="w-full">Pedir Ahora</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
