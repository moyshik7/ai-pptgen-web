import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/contexts/auth-context"
import { Toaster } from "@/components/ui/sonner"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
    title: "Chitrolekha - AI Presentation Generator",
    description:
        "Transform your ideas into stunning presentations with AI. Generate PowerPoint presentations from text, thesis, and documents instantly.",
    generator: "Chitrolekha",
    keywords: [
        "AI",
        "presentation",
        "PowerPoint",
        "generator",
        "slides",
    ],
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body className="font-sans antialiased">
                <AuthProvider>
                    {children}
                    <Toaster />
                </AuthProvider>
                <Analytics />
                <SpeedInsights/>
                <GoogleAnalytics gaId="G-V3Q2TL68R6" />
                {/*<GoogleTagManager gtmId="GTM-XYZ" /> */}
            </body>
        </html>
    )
}
