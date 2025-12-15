export const TOKEN_PRICE = 6 // BDT per token

export const PRICING_PLANS = {
    free: {
        id: "free",
        name: "Free",
        price: 0,
        currency: "৳",
        period: "forever",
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
    pro: {
        id: "pro",
        name: "Pro",
        price: 399,
        currency: "৳",
        period: "/month",
        description: "For professionals and regular users",
        features: [
            "99 presentations per month",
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
    ultra: {
        id: "ultra",
        name: "Ultra",
        price: 799,
        currency: "৳",
        period: "/month",
        description: "For teams and power users",
        features: [
            "Everything in Pro",
            "Unlimited presentations",
            "Team workspace",
            "API access",
            "Dedicated support",
            "Analytics dashboard for API",
            "White-label options",
        ],
        cta: "Go Ultra",
        popular: false,
    },
    "one-night-stand": {
        id: "one-night-stand",
        name: "One Night Stand",
        price: 99,
        currency: "৳",
        period: "one-time",
        description: "For one-time presentation needs",
        features: [
            "20 presentations",
            "Valid for 48 hours",
            "All AI models",
            "All templates",
            "Full export options",
            "No renewal required",
        ],
        cta: "Get One Night Stand",
        popular: false,
    },
}

export function getPlanDetails(planId) {
    return PRICING_PLANS[planId] || null
}

export function formatPrice(plan) {
    if (plan.price === 0) {
        return "Free"
    }
    return `${plan.currency}${plan.price.toLocaleString()}`
}
