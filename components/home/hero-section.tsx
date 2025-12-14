"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { ArrowRight, Sparkles, FileText, Zap } from "lucide-react"

export function HeroSection() {
    const { isAuthenticated } = useAuth()

    return (
        <section className="relative overflow-hidden py-20 sm:py-32">
            {/* Decorative background elements */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    {/* Badge */}
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">
                            AI-Powered Presentation Generator
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Transform Ideas into{" "}
                        <span className="text-primary">
                            Stunning Presentations
                        </span>
                    </h1>

                    {/* Subheading */}
                    <p className="mt-6 text-pretty text-lg text-muted-foreground sm:text-xl">
                        Chitrolekha uses AI to generate beautiful PowerPoint
                        presentations from your text, thesis, and documents.
                        Create professional slides in seconds, not hours.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button size="lg" asChild className="group">
                            <Link
                                href={isAuthenticated ? "/generate" : "/signup"}
                            >
                                {isAuthenticated
                                    ? "Start Creating"
                                    : "Get Started for Free"}
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="/pricing">View Pricing</Link>
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="mt-16 grid grid-cols-3 gap-8 border-t border-border pt-8">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary">
                                10K+
                            </div>
                            <div className="mt-1 text-sm text-muted-foreground">
                                Presentations Created
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary">
                                5K+
                            </div>
                            <div className="mt-1 text-sm text-muted-foreground">
                                Happy Users
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary">
                                99%
                            </div>
                            <div className="mt-1 text-sm text-muted-foreground">
                                Satisfaction Rate
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preview Image/Demo */}
                <div className="mt-16">
                    <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                        <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
                            <div className="h-3 w-3 rounded-full bg-destructive/50" />
                            <div className="h-3 w-3 rounded-full bg-chart-4/50" />
                            <div className="h-3 w-3 rounded-full bg-accent/50" />
                        </div>
                        <div className="p-8">
                            <div className="flex items-center gap-4 rounded-xl bg-muted/50 p-6">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <FileText className="h-6 w-6 text-primary" />
                                </div>
                                <div className="flex-1">
                                    <div className="h-4 w-3/4 rounded bg-muted" />
                                    <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="h-5 w-5 text-primary" />
                                    <span className="text-sm font-medium text-primary">
                                        Generating...
                                    </span>
                                </div>
                            </div>
                            <div className="mt-6 grid grid-cols-3 gap-4">
                                {[1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        className="aspect-video rounded-lg bg-muted/50 p-4"
                                    >
                                        <div className="h-3 w-2/3 rounded bg-muted" />
                                        <div className="mt-2 h-2 w-full rounded bg-muted" />
                                        <div className="mt-1 h-2 w-4/5 rounded bg-muted" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
