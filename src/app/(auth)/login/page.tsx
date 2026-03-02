"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Input from "@/components/ui/Input"
import Button from "@/components/ui/Button"
import Link from "next/link"
import { Coffee, LogIn } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [form, setForm] = useState({ email: "", password: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const result = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      })

      if (result?.error) {
        setError("Credenciales inválidas. Intenta de nuevo.")
      } else {
        router.push("/admin")
        router.refresh()
      }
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
          <h1 className="text-2xl font-serif font-700 text-cream-50">Iniciar Sesión</h1>
          <p className="text-stone-400 font-sans text-sm mt-1">Panel de Administración</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-900/30 border border-red-800 text-red-300 text-sm rounded-xl p-3 font-sans">
              {error}
            </div>
          )}
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="admin@origencoffee.pe"
            required
          />
          <Input
            label="Contraseña"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
            required
          />
          <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
            {isLoading ? "Ingresando..." : <><LogIn className="w-4 h-4" /> Ingresar</>}
          </Button>
        </form>

        <p className="text-center text-sm text-stone-500 font-sans mt-6">
          ¿No tienes cuenta?{" "}
          <Link href="/register" className="text-espresso-400 hover:underline">
            Registrarse
          </Link>
        </p>
      </div>
    </div>
  )
}
