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

const plans = [
    {
        name: "Free",
        price: "৳0",
        description: "Perfect for trying out Chitrolekha",
        features: [
            "5 presentations per month",
            "Basic templates",
            "PowerPoint export",
            "Standard AI model",
            "Community support",
        ],
        cta: "Get Started",
        popular: false,
    },
    {
        name: "Pro",
        price: "৳499",
        period: "/month",
        description: "For professionals and regular users",
        features: [
            "Unlimited presentations",
            "Premium templates",
            "All export formats",
            "Advanced AI model",
            "Priority support",
            "Custom branding",
            "Collaboration features",
        ],
        cta: "Upgrade to Pro",
        popular: true,
    },
    {
        name: "Ultra",
        price: "৳999",
        period: "/month",
        description: "For teams and power users",
        features: [
            "Everything in Pro",
            "Team workspace",
            "API access",
            "Custom AI training",
            "Dedicated support",
            "Analytics dashboard",
            "White-label options",
            "SLA guarantee",
        ],
        cta: "Go Ultra",
        popular: false,
    },
]

export function PricingCards() {
    const { isAuthenticated } = useAuth()

    return (
        <div className="mt-16 grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
                <Card
                    key={plan.name}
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
                                {plan.price}
                            </span>
                            {plan.period && (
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
                            <Link
                                href={isAuthenticated ? "/generate" : "/signup"}
                            >
                                {plan.cta}
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}
