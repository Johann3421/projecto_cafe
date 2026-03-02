import { z } from "zod"

export const productSchema = z.object({
  name: z.string().min(2, "Nombre requerido"),
  slug: z.string().min(2, "Slug requerido"),
  description: z.string().min(10, "Descripción muy corta"),
  shortDesc: z.string().optional(),
  basePrice: z.number().min(0.01, "El precio debe ser mayor a 0"),
  image: z.string().optional(),
  available: z.boolean().default(true),
  featured: z.boolean().default(false),
  isVegan: z.boolean().default(false),
  isGlutenFree: z.boolean().default(false),
  calories: z.number().optional(),
  prepTimeSecs: z.number().min(1).default(120),
  origin: z.string().optional(),
  categoryId: z.string().min(1, "Categoría requerida"),
})

export type ProductInput = z.infer<typeof productSchema>

export const modifierGroupSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  required: z.boolean().default(false),
  multiSelect: z.boolean().default(false),
  minSelect: z.number().min(0).default(0),
  maxSelect: z.number().min(1).default(1),
  position: z.number().default(0),
  modifiers: z.array(
    z.object({
      name: z.string().min(1),
      priceAdjustment: z.number().default(0),
      available: z.boolean().default(true),
      isDefault: z.boolean().default(false),
      position: z.number().default(0),
    })
  ),
})
