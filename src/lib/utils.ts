import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  // Simple cn implementation without tailwind-merge for v4 compat
  return inputs
    .flat()
    .filter(Boolean)
    .join(" ")
}

export function formatPrice(amount: number): string {
  const symbol = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "S/"
  return `${symbol} ${amount.toFixed(2)}`
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  if (mins === 0) return `${secs}s`
  if (secs === 0) return `${mins} min`
  return `${mins}:${secs.toString().padStart(2, "0")} min`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

let currentLetter = "A"
let currentNumber = 0
let lastResetDate = ""

export function generateOrderCode(): string {
  const today = new Date().toISOString().split("T")[0]
  if (lastResetDate !== today) {
    currentLetter = "A"
    currentNumber = 0
    lastResetDate = today
  }
  currentNumber++
  if (currentNumber > 99) {
    currentNumber = 1
    currentLetter = String.fromCharCode(currentLetter.charCodeAt(0) + 1)
  }
  return `${currentLetter}-${currentNumber.toString().padStart(2, "0")}`
}

export function generateCartItemId(productId: string, modifierIds: string[]): string {
  const sorted = [...modifierIds].sort().join(",")
  return `${productId}::${sorted}`
}

export function getElapsedTime(createdAt: string | Date): string {
  const now = new Date()
  const created = new Date(createdAt)
  const diffMs = now.getTime() - created.getTime()
  const mins = Math.floor(diffMs / 60000)
  const secs = Math.floor((diffMs % 60000) / 1000)
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function getElapsedMinutes(createdAt: string | Date): number {
  const now = new Date()
  const created = new Date(createdAt)
  return (now.getTime() - created.getTime()) / 60000
}

export const IGV_RATE = 0.18
