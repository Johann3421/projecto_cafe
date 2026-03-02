"use client"

import { cn } from "@/lib/utils"
import { Clock } from "lucide-react"
import type { TimeSlot } from "@/types"

interface TimeSlotPickerProps {
  slots?: TimeSlot[]
  selectedTime: string | null
  onChange: (time: string) => void
}

function generateDefaultSlots(): TimeSlot[] {
  const slots: TimeSlot[] = []
  const now = new Date()
  const currentHour = now.getHours()
  const currentMin = now.getMinutes()

  for (let h = 7; h <= 20; h++) {
    for (let m = 0; m < 60; m += 30) {
      const isPast = h < currentHour || (h === currentHour && m <= currentMin)
      const time = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
      const display = `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`
      slots.push({ time, display, available: !isPast, ordersBooked: 0 })
    }
  }
  return slots
}

export default function TimeSlotPicker({ slots, selectedTime, onChange }: TimeSlotPickerProps) {
  const displaySlots = slots && slots.length > 0 ? slots : generateDefaultSlots()
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-espresso-500" />
        <h3 className="font-sans text-base font-600 text-bark">Hora de recojo</h3>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {displaySlots.map((slot) => (
          <button
            key={slot.time}
            type="button"
            onClick={() => slot.available && onChange(slot.time)}
            disabled={!slot.available}
            className={cn(
              "py-3 px-2 rounded-xl border text-center font-sans text-sm transition-all duration-100",
              "focus:outline-none focus:ring-2 focus:ring-espresso-300",
              selectedTime === slot.time
                ? "bg-espresso-500 border-espresso-500 text-white font-600"
                : slot.available
                ? "bg-white border-cream-300 text-bark hover:bg-cream-100"
                : "bg-cream-100 border-cream-200 text-steam-400 cursor-not-allowed"
            )}
          >
            <span className="block font-500">{slot.display}</span>
            <span className="block text-[10px] mt-0.5 opacity-70">
              {slot.ordersBooked}/5 pedidos
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
