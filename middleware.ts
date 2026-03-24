import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Simple middleware that checks for the auth session cookie
// without importing any Node.js-specific auth modules
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isOnDashboard = pathname.startsWith("/secure-admin")
  const isOnCandidateArea = pathname.startsWith("/jobs") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/talent")

  if (isOnDashboard || isOnCandidateArea) {
    // Check for the NextAuth session cookie (works in edge runtime)
    const sessionToken =
      request.cookies.get("__Secure-authjs.session-token")?.value ||
      request.cookies.get("authjs.session-token")?.value ||
      request.cookies.get("__Secure-next-auth.session-token")?.value ||
      request.cookies.get("next-auth.session-token")?.value

    if (!sessionToken) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
