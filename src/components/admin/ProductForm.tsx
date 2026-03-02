"use client"

import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Input from "@/components/ui/Input"
import Button from "@/components/ui/Button"
import { Plus, Trash2 } from "lucide-react"
import type { Category } from "@/types"

const schema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  shortDesc: z.string().optional(),
  basePrice: z.coerce.number().min(0.01),
  image: z.string().optional(),
  available: z.boolean(),
  featured: z.boolean(),
  isVegan: z.boolean(),
  isGlutenFree: z.boolean(),
  calories: z.coerce.number().optional(),
  prepTimeSecs: z.coerce.number().min(1),
  origin: z.string().optional(),
  categoryId: z.string().min(1),
  modifierGroups: z.array(
    z.object({
      name: z.string().min(1),
      slug: z.string().min(1),
      required: z.boolean(),
      multiSelect: z.boolean(),
      maxSelect: z.coerce.number().min(1),
      modifiers: z.array(
        z.object({
          name: z.string().min(1),
          priceAdjustment: z.coerce.number(),
          isDefault: z.boolean(),
        })
      ),
    })
  ),
})

type FormValues = z.infer<typeof schema>

interface ProductFormProps {
  categories: Category[]
  initialValues?: Partial<FormValues>
  onSubmit: (data: FormValues) => Promise<void>
  isLoading?: boolean
}

export default function ProductForm({ categories, initialValues, onSubmit, isLoading }: ProductFormProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      basePrice: 0,
      available: true,
      featured: false,
      isVegan: false,
      isGlutenFree: false,
      prepTimeSecs: 120,
      categoryId: "",
      modifierGroups: [],
      ...initialValues,
    },
  })

  const { fields: modGroups, append: addGroup, remove: removeGroup } = useFieldArray({
    control,
    name: "modifierGroups",
  })

  const name = watch("name")

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Nombre" {...register("name")} error={errors.name?.message}
          onChange={(e) => {
            register("name").onChange(e)
            const slug = e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
            setValue("slug", slug)
          }}
        />
        <Input label="Slug" {...register("slug")} error={errors.slug?.message} />
      </div>

      <div>
        <label className="text-label-caption mb-1.5 block">Descripción</label>
        <textarea
          {...register("description")}
          rows={3}
          className="w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-white text-sm font-sans focus:outline-none focus:ring-2 focus:ring-espresso-500 resize-none"
        />
        {errors.description && <p className="text-xs text-red-400 mt-1">{errors.description.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input label="Precio Base (S/)" type="number" step="0.01" {...register("basePrice")} error={errors.basePrice?.message} />
        <Input label="Tiempo preparación (seg)" type="number" {...register("prepTimeSecs")} />
        <Input label="Calorías" type="number" {...register("calories")} />
      </div>

      <div>
        <label className="text-label-caption mb-1.5 block">Categoría</label>
        <select {...register("categoryId")} className="w-full h-11 rounded-xl border border-stone-700 bg-stone-800 px-4 text-white text-sm font-sans focus:outline-none focus:ring-2 focus:ring-espresso-500">
          <option value="">Seleccionar...</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
          ))}
        </select>
      </div>

      <Input label="Imagen URL" {...register("image")} />
      <Input label="Origen" {...register("origin")} placeholder="ej: Granos de Puno, 1800 msnm" />

      <div className="flex flex-wrap gap-4">
        {[
          { name: "available" as const, label: "Disponible" },
          { name: "featured" as const, label: "Destacado" },
          { name: "isVegan" as const, label: "Vegano" },
          { name: "isGlutenFree" as const, label: "Sin Gluten" },
        ].map((field) => (
          <label key={field.name} className="flex items-center gap-2 text-sm text-stone-300 font-sans cursor-pointer">
            <input type="checkbox" {...register(field.name)} className="rounded" />
            {field.label}
          </label>
        ))}
      </div>

      {/* Modifier Groups */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-white font-sans font-600">Grupos de Modificadores</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addGroup({ name: "", slug: "", required: false, multiSelect: false, maxSelect: 1, modifiers: [{ name: "", priceAdjustment: 0, isDefault: false }] })}
          >
            <Plus className="w-4 h-4" /> Agregar Grupo
          </Button>
        </div>

        {modGroups.map((group, gIdx) => (
          <div key={group.id} className="p-4 rounded-xl bg-stone-800/50 border border-stone-700 space-y-3">
            <div className="flex items-center gap-2">
              <Input placeholder="Nombre del grupo" {...register(`modifierGroups.${gIdx}.name`)} />
              <button type="button" onClick={() => removeGroup(gIdx)} className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="flex gap-4 text-sm text-stone-300">
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="checkbox" {...register(`modifierGroups.${gIdx}.required`)} /> Requerido
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="checkbox" {...register(`modifierGroups.${gIdx}.multiSelect`)} /> Multi-selección
              </label>
            </div>
          </div>
        ))}
      </div>

      <Button type="submit" size="lg" disabled={isLoading} className="w-full">
        {isLoading ? "Guardando..." : "Guardar Producto"}
      </Button>
    </form>
  )
}
