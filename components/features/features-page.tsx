"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Sparkles,
    Wand2,
    Zap,
    Palette,
    Download,
    Edit3,
    Share2,
    BarChart3,
    Lock,
    Accessibility,
    Code,
    Clock,
} from "lucide-react"

const featureCategories = [
    {
        id: "creation",
        name: "Creation",
        icon: Wand2,
        features: [
            {
                icon: Sparkles,
                title: "AI-Powered Generation",
                description:
                    "Transform any text, document, or idea into a fully structured presentation using advanced AI. Just describe what you need and let our AI do the heavy lifting.",
                benefits: [
                    "Text-to-presentation in seconds",
                    "Multiple content type support",
                    "Intelligent content organization",
                ],
            },
            {
                icon: Zap,
                title: "Lightning Fast Processing",
                description:
                    "Generate complete presentations instantly. No waiting, no delays. Get results in seconds whether you're creating from scratch or refining existing content.",
                benefits: [
                    "Real-time generation",
                    "Batch processing support",
                    "Optimized performance",
                ],
            },
            {
                icon: Edit3,
                title: "Smart Content Organization",
                description:
                    "Our AI automatically structures your content into logical slides with appropriate headings, bullet points, and visual hierarchy.",
                benefits: [
                    "Auto-generated slide structure",
                    "Intelligent bullet point creation",
                    "Optimal content flow",
                ],
            },
        ],
    },
    {
        id: "design",
        name: "Design & Customization",
        icon: Palette,
        features: [
            {
                icon: Palette,
                title: "8 Professional Themes",
                description:
                    "Choose from Modern, Gradient, Pastel, Dark, Pink, Leaves, Medical, and Vintage themes. Each theme is professionally designed with color harmony in mind.",
                benefits: [
                    "Modern & Gradient themes",
                    "Soft Pastel options",
                    "Dark mode support",
                    "Specialized themes",
                ],
            },
            {
                icon: Edit3,
                title: "Full Slide Editing",
                description:
                    "Customize every aspect of your presentation. Edit slide titles, content, speaker notes, and rearrange slides with an intuitive editor.",
                benefits: [
                    "Edit slide titles & content",
                    "Add speaker notes",
                    "Reorder and delete slides",
                    "Real-time preview",
                ],
            },
            {
                icon: Sparkles,
                title: "Instant Theme Switching",
                description:
                    "Try different themes without regenerating. Switch between any of our 8 themes before downloading to find the perfect fit for your presentation.",
                benefits: [
                    "Live theme preview",
                    "One-click theme switching",
                    "Theme-aware styling",
                ],
            },
        ],
    },
    {
        id: "export",
        name: "Export & Sharing",
        icon: Download,
        features: [
            {
                icon: Download,
                title: "Multiple Export Formats",
                description:
                    "Download your presentations in both PowerPoint (PPTX) and PDF formats. Compatible with all major office suites and tools.",
                benefits: [
                    "PPTX export support",
                    "PDF generation",
                    "Full format compatibility",
                ],
            },
            {
                icon: Share2,
                title: "Project History & Management",
                description:
                    "Keep track of all your generated presentations. Access, download, and manage your project history from your profile.",
                benefits: [
                    "Unlimited project history",
                    "Easy access to past work",
                    "Organized project management",
                ],
            },
            {
                icon: Clock,
                title: "Quick Download Options",
                description:
                    "Download your presentations instantly in your preferred format. Choose between PPTX or PDF with a single click.",
                benefits: [
                    "Instant downloads",
                    "Format selection",
                    "Batch download support",
                ],
            },
        ],
    },
    {
        id: "collaboration",
        name: "Features & Security",
        icon: Lock,
        features: [
            {
                icon: Lock,
                title: "Secure Authentication",
                description:
                    "Sign in securely with Discord OAuth. Your data is protected with industry-standard security measures.",
                benefits: [
                    "Discord OAuth integration",
                    "Secure sessions",
                    "Data encryption",
                ],
            },
            {
                icon: BarChart3,
                title: "Usage Credits System",
                description:
                    "Flexible credit-based system for presentation generation. Manage your usage and upgrade as needed.",
                benefits: [
                    "Flexible credit system",
                    "Usage tracking",
                    "Upgrade options",
                ],
            },
            {
                icon: Accessibility,
                title: "Accessibility First",
                description:
                    "Built with accessibility in mind. Keyboard navigation, screen reader support, and WCAG compliance.",
                benefits: [
                    "Keyboard accessible",
                    "Screen reader support",
                    "WCAG compliant",
                ],
            },
        ],
    },
]

interface Feature {
    icon: React.ComponentType<{ className?: string }>
    title: string
    description: string
    benefits: string[]
}

interface FeatureCategory {
    id: string
    name: string
    icon: React.ComponentType<{ className?: string }>
    features: Feature[]
}

function FeatureCard({ feature }: { feature: Feature }) {
    const Icon = feature.icon
    return (
        <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 hover:bg-card/80 transition-all duration-300">
            <CardHeader>
                <div className="mb-4 inline-block rounded-lg bg-primary/10 p-3">
                    <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <CardDescription className="text-base">{feature.description}</CardDescription>
                <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground">Key benefits:</p>
                    <ul className="space-y-2">
                        {feature.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
    )
}

export function FeaturesPage() {
    const [activeTab, setActiveTab] = useState("creation")

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-border/50 bg-linear-to-b from-background via-background to-primary/5 px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl min-h-[45vh] flex flex-col items-center justify-center">
                    <div className="text-center">
                        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            Everything you need to create amazing presentations
                        </h1>
                        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                            Chitrolekha combines AI-powered generation, beautiful design, and seamless export to make presentation creation effortless.
                        </p>
                    </div>
                </div>
            </section>

            {/* Features by Category */}
            <section className="px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-12 bg-muted/50">
                            {featureCategories.map((category) => {
                                const IconComponent = category.icon
                                return (
                                    <TabsTrigger
                                        key={category.id}
                                        value={category.id}
                                        className="flex items-center gap-2"
                                    >
                                        <IconComponent className="h-4 w-4" />
                                        <span className="hidden sm:inline">{category.name}</span>
                                    </TabsTrigger>
                                )
                            })}
                        </TabsList>

                        {featureCategories.map((category) => (
                            <TabsContent
                                key={category.id}
                                value={category.id}
                                className="space-y-8"
                            >
                                <div className="text-center mb-12">
                                    <h2 className="text-3xl font-bold mb-3">{category.name}</h2>
                                    <p className="text-muted-foreground">
                                        Comprehensive tools for {category.name.toLowerCase()}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    {category.features.map((feature, idx) => (
                                        <FeatureCard key={idx} feature={feature} />
                                    ))}
                                </div>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </section>

            {/* Highlight Section */}
            <section className="border-y border-border/50 bg-linear-to-r from-primary/5 via-transparent to-primary/5 px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div className="text-center">
                            <div className="mb-4 text-4xl font-bold text-primary">AI-Powered</div>
                            <p className="text-muted-foreground">
                                Advanced AI technology transforms your ideas into professional presentations
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mb-4 text-4xl font-bold text-primary">8 Themes</div>
                            <p className="text-muted-foreground">
                                Choose from beautifully designed themes or customize to your preference
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mb-4 text-4xl font-bold text-primary">Instant Export</div>
                            <p className="text-muted-foreground">
                                Download as PPTX or PDF in seconds, ready to use anywhere
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
                        Ready to create amazing presentations?
                    </h2>
                    <p className="mb-8 text-lg text-muted-foreground">
                        Start generating beautiful presentations with AI in seconds. No design skills required.
                    </p>
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                        <Button size="lg" className="gap-2" asChild>
                            <Link href="/generate">
                                <Sparkles className="h-4 w-4" />
                                Start Creating
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="/pricing">
                                View Pricing
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}
