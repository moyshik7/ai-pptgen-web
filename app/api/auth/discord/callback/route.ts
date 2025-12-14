import { type NextRequest, NextResponse } from "next/server"

const DISCORD_CLIENT_ID = process.env.DISCORD_CLIENT_ID
const DISCORD_CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET
const REDIRECT_URI = process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI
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
        /*
        // Exchange code for access token
        const tokenResponse = await fetch(
            "https://discord.com/api/oauth2/token",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    client_id: DISCORD_CLIENT_ID!,
                    client_secret: DISCORD_CLIENT_SECRET!,
                    grant_type: "authorization_code",
                    code,
                    redirect_uri: REDIRECT_URI!,
                }),
            }
        )

        const tokenData = await tokenResponse.json()

        if (!tokenData.access_token) {
            return NextResponse.redirect(
                new URL("/login?error=token_failed", request.url)
            )
        }

        // Get user info from Discord
        const userResponse = await fetch("https://discord.com/api/users/@me", {
            headers: {
                Authorization: `Bearer ${tokenData.access_token}`,
            },
        })

        const userData = await userResponse.json()
        */

        // Call backend API to authenticate
        const backendAuthResponse = await fetch(`${BACKEND_API_URL}/api/auth/callback?code=${code}`, {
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
            discordId: backendAuthData.user.discordId,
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
        console.error("Discord OAuth error:", error)
        return NextResponse.redirect(
            new URL("/login?error=oauth_failed", request.url)
        )
    }
}
