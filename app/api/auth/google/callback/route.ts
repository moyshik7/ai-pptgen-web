import { type NextRequest, NextResponse } from "next/server"

const BACKEND_API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams
    const code = searchParams.get("code")

    if (!code) {
        return NextResponse.redirect(
            new URL("/login?error=no_code", request.url)
        )
    }

    try {
        // Call backend API to authenticate
        const backendAuthResponse = await fetch(`${BACKEND_API_URL}/api/auth/google/callback?code=${code}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        })

        const backendAuthData = await backendAuthResponse.json()

        if (!backendAuthData.success || !backendAuthData.token) {
            return NextResponse.redirect(
                new URL("/login?error=backend_auth_failed", request.url)
            )
        }

        // Prepare login data with token
        const loginData = {
            token: backendAuthData.token,
            googleId: backendAuthData.user.googleId,
            username: backendAuthData.user.username,
            email: backendAuthData.user.email,
            avatar: backendAuthData.user.avatar,
        }

        // Encode the user data and redirect to complete login on client side
        const encodedData = encodeURIComponent(JSON.stringify(loginData))
        return NextResponse.redirect(
            new URL(`/auth/complete?data=${encodedData}`, request.url)
        )
    } catch (error) {
        console.error("Google OAuth error:", error)
        return NextResponse.redirect(
            new URL("/login?error=oauth_failed", request.url)
        )
    }
}
