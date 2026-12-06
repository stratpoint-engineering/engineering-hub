import NextAuth from "next-auth"
import { authConfig } from "@/auth.config"
import { NextResponse } from "next/server"

const { auth } = NextAuth(authConfig)

// Local preview only: `next dev` with HUB_PREVIEW_NO_SIGNIN=1 shows the pages without Google sign-in.
// It needs NODE_ENV=development, so it is never active in a production build or deployment.
const previewWithoutSignIn =
  process.env.NODE_ENV === "development" && process.env.HUB_PREVIEW_NO_SIGNIN === "1"

export default auth((req) => {
  if (previewWithoutSignIn) return
  if (!req.auth) {
    const signInUrl = new URL("/api/auth/signin", req.url)
    signInUrl.searchParams.set("callbackUrl", req.url)
    return NextResponse.redirect(signInUrl)
  }
})

export const config = {
  matcher: [
    "/((?!api/auth|auth|_next/static|_next/image|.*\\.ico|.*\\.svg|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.webp).*)",
  ],
}
