import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { z } from "zod"

const updateSchema = z.object({
  status: z.enum(["PENDING", "PREPARING", "READY", "COMPLETED", "CANCELLED"]),
})

interface RouteContext {
  params: Promise<{ id: string }>
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await req.json()
    const { status } = updateSchema.parse(body)

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: {
        items: {
          include: {
            product: { select: { name: true } },
            modifiers: true,
          },
        },
      },
    })

    // Emit SSE event
    const eventType = status === "READY" ? "ORDER_COMPLETED" : "ITEM_STATUS_CHANGED"
    globalThis.__sseClients?.forEach((controller: any) => {
      try {
        controller.enqueue(`event: ${eventType}\ndata: ${JSON.stringify({
          type: eventType,
          orderId: order.id,
          orderCode: order.orderCode,
          status: order.status,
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

    return NextResponse.json({ success: true, order })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 })
    }
    console.error("Update order error:", error)
    return NextResponse.json({ error: "Error al actualizar la orden" }, { status: 500 })
  }
}
