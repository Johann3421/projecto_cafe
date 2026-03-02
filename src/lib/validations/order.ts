import { z } from "zod"

export const placeOrderSchema = z.object({
  type: z.enum(["PICKUP", "IN_STORE"]),
  pickupTime: z.string().optional(),
  payMethod: z.enum(["CASH", "CARD", "YAPE", "PLIN", "LOYALTY_POINTS"]),
  name: z.string().min(2, "Nombre requerido"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(6, "Teléfono requerido"),
  notes: z.string().optional(),
  pointsToRedeem: z.number().min(0).optional(),
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().min(1),
      notes: z.string().optional(),
      modifiers: z.array(
        z.object({
          modifierId: z.string(),
          priceAdjustment: z.number(),
        })
      ),
    })
  ).min(1, "El pedido debe tener al menos un producto"),
})

export type PlaceOrderInput = z.infer<typeof placeOrderSchema>

export const updateOrderStatusSchema = z.object({
  orderId: z.string(),
  status: z.enum(["IN_QUEUE", "PREPARING", "READY", "DELIVERED", "CANCELLED"]),
})

export const updateItemStatusSchema = z.object({
  itemId: z.string(),
  status: z.enum(["IN_QUEUE", "PREPARING", "READY", "DELIVERED"]),
})
