import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { generateOrderCode, IGV_RATE } from "@/lib/utils"
import { z } from "zod"

const orderItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1),
  unitPrice: z.number().min(0),
  notes: z.string().optional(),
  modifiers: z.array(z.object({
    modifierId: z.string(),
    name: z.string(),
    priceAdjustment: z.number(),
  })).optional(),
})

const createOrderSchema = z.object({
  customerName: z.string().min(1),
  customerPhone: z.string().optional(),
  customerEmail: z.string().email().optional(),
  notes: z.string().optional(),
  orderType: z.enum(["DINE_IN", "PICKUP", "DELIVERY"]),
  pickupTime: z.string().optional(),
  items: z.array(orderItemSchema).min(1),
})

// GET - List orders
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const status = searchParams.get("status")
  const limit = parseInt(searchParams.get("limit") || "50")

  const where: any = {}
  if (status) where.status = status

  const orders = await prisma.order.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: limit,
    include: {
      items: {
        include: {
          product: { select: { id: true, name: true, image: true } },
          modifiers: true,
        },
      },
    },
  })

  return NextResponse.json({ orders })
}

// POST - Create order
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = createOrderSchema.parse(body)

    const orderCode = await generateOrderCode()

    // Calculate totals
    let subtotal = 0
    for (const item of data.items) {
      const modTotal = item.modifiers?.reduce((sum, m) => sum + m.priceAdjustment, 0) || 0
      subtotal += (item.unitPrice + modTotal) * item.quantity
    }
    const igv = subtotal * IGV_RATE
    const total = subtotal + igv

    const order = await prisma.order.create({
      data: {
        orderCode,
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        customerEmail: data.customerEmail,
        notes: data.notes,
        orderType: data.orderType,
        pickupTime: data.pickupTime ? new Date(data.pickupTime) : null,
        status: "PENDING",
        subtotal,
        igv,
        total,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            notes: item.notes,
            status: "QUEUED",
            modifiers: item.modifiers && item.modifiers.length > 0 ? {
              create: item.modifiers.map((m) => ({
                modifierId: m.modifierId,
                name: m.name,
                priceAdjustment: m.priceAdjustment,
              })),
            } : undefined,
          })),
        },
      },
      include: {
        items: { include: { product: true, modifiers: true } },
      },
    })

    // Emit SSE event for barista
    globalThis.__sseClients?.forEach((controller: any) => {
      try {
        controller.enqueue(`event: NEW_ORDER\ndata: ${JSON.stringify({
          type: "NEW_ORDER",
          order: {
            id: order.id,
            orderCode: order.orderCode,
            status: order.status,
            orderType: order.orderType,
            customerName: order.customerName,
            createdAt: order.createdAt.toISOString(),
            items: order.items.map((i) => ({
              id: i.id,
              productName: i.product.name,
              quantity: i.quantity,
              status: i.status,
              modifiers: i.modifiers.map((m) => m.name),
            })),
          },
        })}\n\n`)
      } catch {}
    })

    return NextResponse.json({ orderId: order.id, orderCode: order.orderCode }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 })
    }
    console.error("Create order error:", error)
    return NextResponse.json({ error: "Error al crear la orden" }, { status: 500 })
  }
}

// Declare global SSE clients set
declare global {
  var __sseClients: Set<ReadableStreamDefaultController> | undefined
}
