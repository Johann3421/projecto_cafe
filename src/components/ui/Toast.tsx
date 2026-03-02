"use client"

import { useEffect, useState } from "react"
import { CheckCircle, XCircle, AlertTriangle, X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ToastData {
  id: string
  type: "success" | "error" | "warning" | "info"
  message: string
}

let toastListeners: ((toast: ToastData) => void)[] = []

export function showToast(type: ToastData["type"], message: string) {
  const toast: ToastData = { id: crypto.randomUUID(), type, message }
  toastListeners.forEach((fn) => fn(toast))
}

export function ToastProvider() {
  const [toasts, setToasts] = useState<ToastData[]>([])

  useEffect(() => {
    const listener = (toast: ToastData) => {
      setToasts((prev) => [...prev, toast])
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id))
      }, 4000)
    }
    toastListeners.push(listener)
    return () => {
      toastListeners = toastListeners.filter((fn) => fn !== listener)
    }
  }, [])

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "flex items-center gap-3 rounded-xl px-4 py-3 shadow-warm animate-fade-up font-sans text-sm",
            toast.type === "success" && "bg-emerald-50 text-emerald-800 border border-emerald-200",
            toast.type === "error" && "bg-red-50 text-red-800 border border-red-200",
            toast.type === "warning" && "bg-amber-50 text-amber-800 border border-amber-200",
            toast.type === "info" && "bg-blue-50 text-blue-800 border border-blue-200"
          )}
        >
          {toast.type === "success" && <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />}
          {toast.type === "error" && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
          {toast.type === "warning" && <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />}
          <span className="flex-1">{toast.message}</span>
          <button
            onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
            className="shrink-0 p-1 rounded hover:bg-black/5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  )
}
