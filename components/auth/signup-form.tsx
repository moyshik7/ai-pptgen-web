"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Check } from "lucide-react"
import Link from "next/link"

const benefits = [
    "Create unlimited presentations",
    "Access premium templates",
    "Export to multiple formats",
    "24/7 AI assistance",
]

export function SignupForm() {
    const handleDiscordSignup = () => {
        // Discord OAuth URL - replace with your actual Discord OAuth URL
        const DISCORD_CLIENT_ID =
            process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID ||
            "YOUR_DISCORD_CLIENT_ID"
        const REDIRECT_URI =
            process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI ||
            `${window.location.origin}/api/auth/discord/callback`
        const DISCORD_AUTH_URL = `https://discord.com/api/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}&redirect_uri=${encodeURIComponent(
            REDIRECT_URI
        )}&response_type=code&scope=identify%20email`

        window.location.href = DISCORD_AUTH_URL
    }

    return (
        <Card className="w-full max-w-md border-border shadow-lg">
            <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                    <Sparkles className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Create Your Account</CardTitle>
                <CardDescription>
                    Join Chitrolekha and start creating stunning presentations
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Benefits */}
                <div className="rounded-lg bg-muted/50 p-4">
                    <p className="mb-3 text-sm font-medium">
                        What you get with Chitrolekha:
                    </p>
                    <ul className="space-y-2">
                        {benefits.map((benefit, index) => (
                            <li
                                key={index}
                                className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-primary/20">
                                    <Check className="h-2.5 w-2.5 text-primary" />
                                </div>
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>

                <Button
                    onClick={handleDiscordSignup}
                    className="w-full gap-2 bg-[#5865F2] hover:bg-[#4752C4]"
                    size="lg"
                >
                    <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                    >
                        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                    </svg>
                    Sign up with Discord
                </Button>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                            Fast & Secure
                        </span>
                    </div>
                </div>

                <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="font-medium text-primary hover:underline"
                    >
                        Login
                    </Link>
                </p>

                <p className="text-center text-xs text-muted-foreground">
                    By signing up, you agree to our{" "}
                    <Link
                        href="/terms"
                        className="text-primary hover:underline"
                    >
                        Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                        href="/terms"
                        className="text-primary hover:underline"
                    >
                        Privacy Policy
                    </Link>
                </p>
            </CardContent>
        </Card>
    )
}
