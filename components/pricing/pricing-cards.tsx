"use client"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { PRICING_PLANS, formatPrice } from "@/lib/pricing"

const planOrder = ["free", "pro", "ultra"]

export function PricingCards() {
    const { isAuthenticated } = useAuth()

    return (
        <div className="mt-16 grid gap-8 md:grid-cols-3">
            {planOrder.map((planId) => {
                const plan = PRICING_PLANS[planId as keyof typeof PRICING_PLANS]
                let href = "/signup"
                
                if (planId === "free" && isAuthenticated) {
                    href = "/generate"
                } else if (planId === "pro" || planId === "ultra") {
                    href = `/upgrade?plan=${planId}`
                } else if (planId === "free") {
                    href = "/signup"
                }

                return (
                    <Card
                        key={plan.id}
                        className={`relative flex flex-col ${
                            plan.popular
                                ? "border-primary shadow-lg shadow-primary/10"
                                : "border-border"
                        }`}
                    >
                        {plan.popular && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                                    Most Popular
                                </span>
                            </div>
                        )}
                        <CardHeader className="text-center">
                            <CardTitle className="text-2xl">{plan.name}</CardTitle>
                            <CardDescription>{plan.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="text-center">
                                <span className="text-4xl font-bold">
                                    {formatPrice(plan)}
                                </span>
                                {plan.period && plan.period !== "forever" && (
                                    <span className="text-muted-foreground">
                                        {plan.period}
                                    </span>
                                )}
                            </div>
                            <ul className="mt-8 space-y-3">
                                {plan.features.map((feature, index) => (
                                    <li
                                        key={index}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                                            <Check className="h-3 w-3 text-primary" />
                                        </div>
                                        <span className="text-sm text-muted-foreground">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button
                                className="w-full"
                                variant={plan.popular ? "default" : "outline"}
                                asChild
                            >
                                <Link href={href}>
                                    {plan.cta}
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                )
            })}
        </div>
    )
}
