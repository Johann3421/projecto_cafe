"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/store/cart"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import TimeSlotPicker from "@/components/public/TimeSlotPicker"
import { formatPrice } from "@/lib/utils"
import { ArrowLeft, ArrowRight, Check, Coffee, MapPin, Clock, User } from "lucide-react"
import Link from "next/link"

type Step = "details" | "pickup" | "review"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, igv, total, clearCart } = useCartStore()
  const [step, setStep] = useState<Step>("details")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    notes: "",
    pickupTime: "",
    orderType: "PICKUP" as "PICKUP" | "DINE_IN",
  })

  if (items.length === 0) {
    router.push("/order")
    return null
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.customerName,
          customerPhone: form.customerPhone || undefined,
          customerEmail: form.customerEmail || undefined,
          notes: form.notes || undefined,
          orderType: form.orderType,
          pickupTime: form.pickupTime || undefined,
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            notes: "",
            modifiers: item.selectedModifiers.map((m) => ({
              modifierId: m.modifierId,
              name: m.name,
              priceAdjustment: m.priceAdjustment,
            })),
          })),
        }),
      })

      if (!res.ok) throw new Error("Error al crear la orden")

      const data = await res.json()
      clearCart()
      router.push(`/success?code=${data.orderCode}`)
    } catch {
      alert("Hubo un error. Intenta de nuevo.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Link href="/order" className="inline-flex items-center gap-1 text-espresso-600 font-sans text-sm mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Volver al pedido
        </Link>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-10">
          {[
            { key: "details", icon: User, label: "Datos" },
            { key: "pickup", icon: MapPin, label: "Recojo" },
            { key: "review", icon: Check, label: "Revisar" },
          ].map((s, i) => {
            const steps: Step[] = ["details", "pickup", "review"]
            const isActive = steps.indexOf(step) >= i
            return (
              <div key={s.key} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-sans font-600 ${isActive ? "bg-espresso-500 text-white" : "bg-cream-200 text-bark-400"}`}>
                  {i + 1}
                </div>
                <span className={`text-sm font-sans hidden sm:block ${isActive ? "text-bark-900" : "text-bark-400"}`}>{s.label}</span>
                {i < 2 && <div className={`flex-1 h-0.5 ${isActive ? "bg-espresso-500" : "bg-cream-200"}`} />}
              </div>
            )
          })}
        </div>

        {/* Step: Details */}
        {step === "details" && (
          <div className="space-y-6">
            <h2 className="text-h2-portal text-bark-900">Tus datos</h2>
            <Input
              label="Nombre *"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              placeholder="Tu nombre"
            />
            <Input
              label="Teléfono"
              value={form.customerPhone}
              onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
              placeholder="+51 9XX XXX XXX"
            />
            <Input
              label="Email"
              type="email"
              value={form.customerEmail}
              onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
              placeholder="tu@email.com"
            />
            <div>
              <label className="text-label-caption mb-1.5 block">Notas (opcional)</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-bark-900 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-espresso-500 resize-none"
                placeholder="Indicaciones especiales..."
              />
            </div>
            <Button
              size="lg"
              className="w-full"
              disabled={!form.customerName.trim()}
              onClick={() => setStep("pickup")}
            >
              Continuar <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Step: Pickup */}
        {step === "pickup" && (
          <div className="space-y-6">
            <h2 className="text-h2-portal text-bark-900">Tipo de Pedido</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "PICKUP" as const, icon: Coffee, label: "Para llevar" },
                { value: "DINE_IN" as const, icon: MapPin, label: "En local" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setForm({ ...form, orderType: opt.value })}
                  className={`p-4 rounded-xl border-2 text-center font-sans transition-colors ${
                    form.orderType === opt.value
                      ? "border-espresso-500 bg-espresso-50 text-espresso-700"
                      : "border-cream-200 bg-white text-bark-600 hover:border-cream-300"
                  }`}
                >
                  <opt.icon className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-500">{opt.label}</span>
                </button>
              ))}
            </div>

            {form.orderType === "PICKUP" && (
              <div>
                <h3 className="font-sans font-600 text-bark-900 mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Hora de recojo
                </h3>
                <TimeSlotPicker
                  selectedTime={form.pickupTime}
                  onChange={(t) => setForm({ ...form, pickupTime: t })}
                />
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("details")} className="flex-shrink-0">
                <ArrowLeft className="w-4 h-4" /> Atrás
              </Button>
              <Button size="lg" className="flex-1" onClick={() => setStep("review")}>
                Revisar Pedido <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step: Review */}
        {step === "review" && (
          <div className="space-y-6">
            <h2 className="text-h2-portal text-bark-900">Revisa tu pedido</h2>

            <div className="bg-white rounded-2xl p-4 space-y-3 shadow-warm">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm font-sans">
                  <span className="text-bark-700">
                    {item.quantity}x {item.name}
                    {item.selectedModifiers.length > 0 && (
                      <span className="text-xs text-bark-400 block">
                        {item.selectedModifiers.map((m) => m.name).join(", ")}
                      </span>
                    )}
                  </span>
                  <span className="text-bark-900 font-600">{formatPrice(item.unitPrice * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-warm space-y-2 text-sm font-sans">
              <div className="flex justify-between text-bark-600">
                <span>Subtotal</span><span>{formatPrice(subtotal())}</span>
              </div>
              <div className="flex justify-between text-bark-600">
                <span>IGV (18%)</span><span>{formatPrice(igv())}</span>
              </div>
              <hr className="border-cream-200" />
              <div className="flex justify-between text-bark-900 font-700 text-lg">
                <span>Total</span><span>{formatPrice(total())}</span>
              </div>
            </div>

            <div className="bg-cream-100 rounded-xl p-4 text-sm font-sans space-y-1">
              <p><strong>Nombre:</strong> {form.customerName}</p>
              {form.customerPhone && <p><strong>Teléfono:</strong> {form.customerPhone}</p>}
              <p><strong>Tipo:</strong> {form.orderType === "PICKUP" ? "Para llevar" : "En local"}</p>
              {form.pickupTime && <p><strong>Hora:</strong> {form.pickupTime}</p>}
              {form.notes && <p><strong>Notas:</strong> {form.notes}</p>}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("pickup")} className="flex-shrink-0">
                <ArrowLeft className="w-4 h-4" /> Atrás
              </Button>
              <Button
                size="lg"
                className="flex-1"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Procesando..." : `Confirmar Pedido — ${formatPrice(total())}`}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
