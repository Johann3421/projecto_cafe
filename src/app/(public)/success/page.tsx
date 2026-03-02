"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Button from "@/components/ui/Button"
import { CheckCircle, Home, ShoppingBag } from "lucide-react"
import { Suspense } from "react"

function SuccessContent() {
  const params = useSearchParams()
  const orderCode = params.get("code") || "---"

  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-sage-100 text-sage-600 flex items-center justify-center mx-auto">
          <CheckCircle className="w-10 h-10" />
        </div>

        <h1 className="text-h1-portal text-bark-900">¡Pedido Confirmado!</h1>
        <p className="text-bark-600 font-sans">
          Tu pedido ha sido recibido y está siendo preparado por nuestros baristas.
        </p>

        <div className="bg-white rounded-2xl p-6 shadow-warm">
          <p className="text-sm text-bark-500 font-sans">Código de Pedido</p>
          <p className="text-3xl font-serif font-700 text-espresso-600 mt-1 tracking-wider">{orderCode}</p>
          <p className="text-xs text-bark-400 font-sans mt-2">
            Presenta este código al recoger tu pedido
          </p>
        </div>

        <div className="bg-espresso-50 rounded-xl p-4 text-sm font-sans text-espresso-700">
          <p className="font-600">¿Qué sigue?</p>
          <p className="mt-1 text-espresso-600">
            Te notificaremos cuando tu pedido esté listo. Tiempo estimado: 5-10 minutos.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link href="/" className="flex-1">
            <Button variant="outline" className="w-full">
              <Home className="w-4 h-4" /> Inicio
            </Button>
          </Link>
          <Link href="/menu" className="flex-1">
            <Button className="w-full">
              <ShoppingBag className="w-4 h-4" /> Seguir Comprando
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream-50 flex items-center justify-center"><p className="text-bark-400 font-sans">Cargando...</p></div>}>
      <SuccessContent />
    </Suspense>
  )
}
