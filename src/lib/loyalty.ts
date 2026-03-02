import { prisma } from "./prisma"

export const POINTS_PER_SOL = parseInt(process.env.NEXT_PUBLIC_LOYALTY_POINTS_PER_SOL || "1")
export const STAMP_THRESHOLD = parseInt(process.env.NEXT_PUBLIC_LOYALTY_STAMP_THRESHOLD || "10")
export const POINTS_VALUE = 0.01 // 1 punto = S/ 0.01

export async function awardPointsForOrder(
  userId: string,
  orderTotal: number,
  orderId: string
) {
  const pointsEarned = Math.floor(orderTotal * POINTS_PER_SOL)
  const stampsEarned = 1

  await prisma.$transaction([
    prisma.loyaltyPoints.upsert({
      where: { userId },
      create: {
        userId,
        points: pointsEarned,
        stamps: stampsEarned,
        totalEarned: pointsEarned,
      },
      update: {
        points: { increment: pointsEarned },
        stamps: { increment: stampsEarned },
        totalEarned: { increment: pointsEarned },
      },
    }),
    prisma.loyaltyTransaction.create({
      data: {
        userId,
        type: "EARN",
        points: pointsEarned,
        description: `Compra S/ ${orderTotal.toFixed(2)} — +${pointsEarned} pts`,
        orderId,
      },
    }),
  ])

  return pointsEarned
}

export async function redeemPoints(
  userId: string,
  pointsToRedeem: number,
  orderId: string
) {
  const discountAmount = pointsToRedeem * POINTS_VALUE

  await prisma.$transaction([
    prisma.loyaltyPoints.update({
      where: { userId },
      data: {
        points: { decrement: pointsToRedeem },
        totalRedeemed: { increment: pointsToRedeem },
      },
    }),
    prisma.loyaltyTransaction.create({
      data: {
        userId,
        type: "REDEEM",
        points: -pointsToRedeem,
        description: `Canje de ${pointsToRedeem} pts — descuento S/ ${discountAmount.toFixed(2)}`,
        orderId,
      },
    }),
  ])

  return discountAmount
}

export async function getUserLoyalty(userId: string) {
  const loyalty = await prisma.loyaltyPoints.findUnique({
    where: { userId },
  })
  return loyalty || { points: 0, stamps: 0, totalEarned: 0, totalRedeemed: 0 }
}
