"use client"

import { useEffect, useRef, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Loader2 } from "lucide-react"

function AuthCompleteContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const { login } = useAuth()
    const hasAttemptedLogin = useRef(false)

    useEffect(() => {
        const completeAuth = async () => {
            if (hasAttemptedLogin.current) {
                return
            }
            hasAttemptedLogin.current = true

            const data = searchParams.get("data")

            if (data) {
                try {
                    const authData = JSON.parse(decodeURIComponent(data))
                    
                    // Call login with auth data including token
                    await login(authData)
                    router.push("/generate")
                } catch (error) {
                    console.error("[Chitrolekha] Auth completion error:", error)
                    router.push(`/login?error=login_failed`)
                }
            } else {
                router.push("/login?error=no_data")
            }
        }

        completeAuth()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams, router])

    return (
        <div className="flex min-h-screen flex-col items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Completing login...</p>
        </div>
    )
}

export default function AuthCompletePage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen flex-col items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">Loading...</p>
                </div>
            }
        >
            <AuthCompleteContent />
        </Suspense>
    )
}
