"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Input from "@/components/ui/Input"
import Button from "@/components/ui/Button"
import Link from "next/link"
import { Coffee, UserPlus } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden")
      return
    }
    if (form.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres")
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "Error al crear la cuenta")
        return
      }

      router.push("/login?registered=1")
    } catch {
      setError("Error de conexión. Intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-stone-900 rounded-3xl p-8 shadow-2xl border border-stone-800">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-espresso-500 text-white flex items-center justify-center mx-auto mb-4">
            <Coffee className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-serif font-700 text-cream-50">Crear Cuenta</h1>
          <p className="text-stone-400 font-sans text-sm mt-1">Únete al programa de lealtad</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-900/30 border border-red-800 text-red-300 text-sm rounded-xl p-3 font-sans">
              {error}
            </div>
          )}
          <Input
            label="Nombre completo"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Tu nombre"
            required
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="tu@email.com"
            required
          />
          <Input
            label="Contraseña"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Mínimo 6 caracteres"
            required
          />
          <Input
            label="Confirmar Contraseña"
            type="password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            placeholder="Repite tu contraseña"
            required
          />
          <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
            {isLoading ? "Creando..." : <><UserPlus className="w-4 h-4" /> Crear Cuenta</>}
          </Button>
        </form>

        <p className="text-center text-sm text-stone-500 font-sans mt-6">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-espresso-400 hover:underline">
            Iniciar Sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
