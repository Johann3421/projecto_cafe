"use client"

import { Minus, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface StepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  size?: "sm" | "md" | "lg"
}

export default function Stepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
}: StepperProps) {
  const sizes = {
    sm: { btn: "h-8 w-8", text: "text-sm w-8" },
    md: { btn: "h-10 w-10", text: "text-base w-10 font-600" },
    lg: { btn: "h-12 w-12", text: "text-lg w-12 font-600" },
  }

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={cn(
          "rounded-xl bg-cream-100 text-bark flex items-center justify-center",
          "hover:bg-cream-200 active:scale-95 transition-all duration-75",
          "disabled:opacity-30 disabled:pointer-events-none",
          sizes[size].btn
        )}
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className={cn("text-center font-sans select-none", sizes[size].text)}>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={cn(
          "rounded-xl bg-cream-100 text-bark flex items-center justify-center",
          "hover:bg-cream-200 active:scale-95 transition-all duration-75",
          "disabled:opacity-30 disabled:pointer-events-none",
          sizes[size].btn
        )}
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  )
}
