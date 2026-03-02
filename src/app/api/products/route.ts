import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET - List products with categories
export async function GET() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: { available: true },
      orderBy: [{ category: { position: "asc" } }, { position: "asc" }],
      include: {
        category: true,
        modifierGroups: {
          include: { modifiers: { orderBy: { position: "asc" } } },
          orderBy: { position: "asc" },
        },
      },
    }),
    prisma.category.findMany({ orderBy: { position: "asc" } }),
  ])

  const mapped = products.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    basePrice: p.basePrice.toNumber(),
    image: p.image,
    available: p.available,
    featured: p.featured,
    isVegan: p.isVegan,
    isGlutenFree: p.isGlutenFree,
    prepTimeSecs: p.prepTimeSecs,
    category: {
      id: p.category.id,
      name: p.category.name,
      slug: p.category.slug,
      icon: p.category.icon,
    },
    modifierGroups: p.modifierGroups.map((mg) => ({
      id: mg.id,
      name: mg.name,
      slug: mg.slug,
      required: mg.required,
      multiSelect: mg.multiSelect,
      maxSelect: mg.maxSelect,
      modifiers: mg.modifiers.map((m) => ({
        id: m.id,
        name: m.name,
        priceAdjustment: m.priceAdjustment.toNumber(),
        isDefault: m.isDefault,
      })),
    })),
  }))

  return NextResponse.json({
    products: mapped,
    categories: categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      icon: c.icon,
    })),
  })
}

// POST - Create product
export async function POST(req: NextRequest) {
  try {
    const data = await req.json()

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        shortDesc: data.shortDesc,
        basePrice: data.basePrice,
        image: data.image,
        available: data.available ?? true,
        featured: data.featured ?? false,
        isVegan: data.isVegan ?? false,
        isGlutenFree: data.isGlutenFree ?? false,
        calories: data.calories,
        prepTimeSecs: data.prepTimeSecs || 120,
        origin: data.origin,
        categoryId: data.categoryId,
        modifierGroups: data.modifierGroups?.length ? {
          create: data.modifierGroups.map((mg: any, idx: number) => ({
            name: mg.name,
            slug: mg.slug || mg.name.toLowerCase().replace(/\s+/g, "-"),
            required: mg.required ?? false,
            multiSelect: mg.multiSelect ?? false,
            maxSelect: mg.maxSelect ?? 1,
            position: idx,
            modifiers: mg.modifiers?.length ? {
              create: mg.modifiers.map((m: any, mIdx: number) => ({
                name: m.name,
                priceAdjustment: m.priceAdjustment || 0,
                isDefault: m.isDefault ?? false,
                available: true,
                position: mIdx,
              })),
            } : undefined,
          })),
        } : undefined,
      },
    })

    return NextResponse.json({ product }, { status: 201 })
  } catch (error) {
    console.error("Create product error:", error)
    return NextResponse.json({ error: "Error al crear el producto" }, { status: 500 })
  }
}
