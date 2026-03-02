import { z } from "zod"

export const reservationSchema = z.object({
  date: z.string().min(1, "Fecha requerida"),
  time: z.string().min(1, "Hora requerida"),
  guests: z.number().min(1).max(12),
  name: z.string().min(2, "Nombre requerido"),
  phone: z.string().min(6, "Teléfono requerido"),
  notes: z.string().optional(),
})

export type ReservationInput = z.infer<typeof reservationSchema>
