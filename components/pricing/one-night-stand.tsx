"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Zap, Sparkles, Check } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"

export function OneNightStand() {
    const { isAuthenticated, user } = useAuth()

    return (
        <div className="mt-20">
            <div className="text-center">
                <h2 className="text-2xl font-bold sm:text-3xl">
                    Need Something Quick?
                </h2>
                <p className="mt-2 text-muted-foreground">
                    Try our special one-time offer for urgent presentation needs
                </p>
            </div>

            <Card className="mt-8 overflow-hidden border-2 border-dashed border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-8">
                    <div className="flex flex-col items-center gap-8 lg:flex-row">
                        {/* Left side - Info */}
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                                <Clock className="h-4 w-4" />
                                Limited Time Access
                            </div>
                            <h3 className="mt-4 text-3xl font-bold">
                                One Night Stand
                            </h3>
                            <p className="mt-2 text-muted-foreground">
                                Get full Pro features for 72 hours. Perfect for
                                that last-minute presentation you need to nail.
                                No strings attached.
                            </p>

                            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
                                <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-primary" />
                                    <span className="text-sm">
                                        12 presentations
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-primary" />
                                    <span className="text-sm">
                                        Premium templates
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-primary" />
                                    <span className="text-sm">
                                        All export formats
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-primary" />
                                    <span className="text-sm">
                                        Advanced AI model
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-primary" />
                                    <span className="text-sm">
                                        Priority support
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Right side - Pricing */}
                        <div className="flex flex-col items-center rounded-2xl bg-card p-8 shadow-lg">
                            <div className="flex items-center gap-2">
                                <Zap className="h-6 w-6 text-primary" />
                                <span className="text-lg font-semibold">
                                    48 Hours of Subscription
                                </span>
                            </div>
                            <div className="mt-4 text-center">
                                <span className="text-5xl font-bold">৳99</span>
                                <span className="text-muted-foreground">
                                    /once
                                </span>
                            </div>
                            <p className="mt-2 text-sm text-muted-foreground">
                                One-time payment
                            </p>
                            <Button
                                size="lg"
                                className="mt-6 w-full gap-2"
                                asChild
                            >
                                <Link
                                    href={
                                        user?.plan === "free"
                                            ? "/upgrade?plan=one-night-stand"
                                            : "/generate"
                                    }
                                >
                                    <Sparkles className="h-4 w-4" />
                                    Get Started Now
                                </Link>
                            </Button>
                            <p className="mt-4 text-center text-xs text-muted-foreground">
                                No auto-renewal. Access expires after 48 hours.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
