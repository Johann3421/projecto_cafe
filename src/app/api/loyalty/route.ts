import { NextRequest, NextResponse } from "next/server"
import { getUserLoyalty, awardPointsForOrder, redeemPoints } from "@/lib/loyalty"
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"

// GET - Get user loyalty
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }

  const loyalty = await getUserLoyalty(session.user.id)
  return NextResponse.json({ loyalty })
}

// POST - Redeem or award points
export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const body = await req.json()
    const { action, orderId, points } = body

    if (action === "award" && orderId) {
      const order = await prisma.order.findUnique({ where: { id: orderId }, select: { total: true } })
      if (!order) return NextResponse.json({ error: "Orden no encontrada" }, { status: 404 })
      const pointsEarned = await awardPointsForOrder(session.user.id, order.total.toNumber(), orderId)
      return NextResponse.json({ success: true, pointsEarned })
    }

    if (action === "redeem" && points) {
      const discount = await redeemPoints(session.user.id, points, orderId || "")
      return NextResponse.json({ success: true, discount })
    }

    return NextResponse.json({ error: "Acción inválida" }, { status: 400 })
  } catch (error) {
    console.error("Loyalty error:", error)
    return NextResponse.json({ error: "Error en programa de lealtad" }, { status: 500 })
  }
}
