import NextAuth from "next-auth"
import { authConfig } from "./auth.config"
import { NextResponse } from "next/server"

const STAFF_ROLES = ["ADMIN", "BARISTA"]

const { auth } = NextAuth(authConfig)

export default auth((req) => {
  const { pathname } = req.nextUrl
  const role = (req as any).auth?.user?.role

  if (pathname.startsWith("/admin")) {
    if (!(req as any).auth) {
      return NextResponse.redirect(new URL("/login", req.url))
    }
    if (!STAFF_ROLES.includes(role ?? "")) {
      return NextResponse.redirect(new URL("/", req.url))
    }
    const baristaAllowed = ["/admin/barista", "/admin/pos"]
    if (
      role === "BARISTA" &&
      !baristaAllowed.some((p) => pathname.startsWith(p))
    ) {
      return NextResponse.redirect(new URL("/admin/barista", req.url))
    }
  }

  if (pathname.startsWith("/loyalty") && !(req as any).auth) {
    return NextResponse.redirect(
      new URL("/login?callbackUrl=/loyalty", req.url)
    )
  }
})

export const config = {
  matcher: ["/admin/:path*", "/loyalty/:path*", "/order/checkout/:path*"],
}
