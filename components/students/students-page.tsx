"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    BookOpen,
    GraduationCap,
    Zap,
    Clock,
    Target,
    Users,
    Award,
    TrendingUp,
    CheckCircle,
    Sparkles,
} from "lucide-react"

const studentBenefits = [
    {
        icon: BookOpen,
        title: "Learn Faster",
        description: "Spend less time on presentation design and more time on learning. Our AI handles the formatting so you can focus on content.",
    },
    {
        icon: Clock,
        title: "Save Hours",
        description: "What takes hours to create manually takes just minutes with Chitrolekha. Meet deadlines without the stress.",
    },
    {
        icon: Target,
        title: "Better Presentations",
        description: "Even without design experience, create professional presentations that impress professors and classmates.",
    },
    {
        icon: TrendingUp,
        title: "Improve Grades",
        description: "Well-designed presentations can significantly impact your academic performance. Stand out with polished work.",
    },
    {
        icon: Users,
        title: "Collaborate Easier",
        description: "Quickly generate multiple versions and share presentations with study groups and project teams.",
    },
    {
        icon: Award,
        title: "Build Skills",
        description: "Learn effective presentation techniques by studying our AI-generated structures and designs.",
    },
]

const useCases = [
    {
        title: "Research Papers & Thesis",
        description: "Convert your research findings and thesis content into compelling presentations for defense or seminars.",
        icon: BookOpen,
    },
    {
        title: "Class Assignments",
        description: "Create polished presentations for class projects, reports, and academic assignments in minutes.",
        icon: GraduationCap,
    },
    {
        title: "Study Materials",
        description: "Transform lecture notes and study guides into visual learning materials for better retention.",
        icon: TrendingUp,
    },
    {
        title: "Seminar Presentations",
        description: "Prepare impressive seminar and presentation assignments with professional slides.",
        icon: Sparkles,
    },
    {
        title: "Group Projects",
        description: "Collaborate with group members to create consistent, professional presentations quickly.",
        icon: Users,
    },
    {
        title: "Conference Papers",
        description: "Present academic work at conferences and symposiums with professionally formatted slides.",
        icon: Award,
    },
]

const universities = [
    {
        name: "Bangladesh Medical College",
        domains: ["bmc-bd.org"],
        discount: "25% OFF",
    },
    {
        name: "Ahsanullah University of Science and Technology",
        domains: ["aust.edu"],
        discount: "15% OFF",
    },
    {
        name: "Dhaka University",
        domains: ["du.ac.bd"],
        discount: "15% OFF",
    },
    {
        name: "BUET",
        domains: ["buet.ac.bd"],
        discount: "15% OFF",
    },
    {
        name: "North South University",
        domains: ["nsu.edu.bd"],
        discount: "15% OFF",
    },
    {
        name: "BRAC University",
        domains: ["bracu.ac.bd"],
        discount: "15% OFF",
    },
]

interface BenefitCardProps {
    icon: React.ComponentType<{ className?: string }>
    title: string
    description: string
}

interface UseCaseCardProps {
    title: string
    description: string
    icon: React.ComponentType<{ className?: string }>
}

function BenefitCard({ icon: Icon, title, description }: BenefitCardProps) {
    return (
        <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 hover:bg-card/80 transition-all duration-300">
            <CardHeader>
                <div className="mb-4 inline-block rounded-lg bg-primary/10 p-3">
                    <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription className="text-base">{description}</CardDescription>
            </CardContent>
        </Card>
    )
}

function UseCaseCard({ title, description, icon: Icon }: UseCaseCardProps) {
    return (
        <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 hover:bg-card/80 transition-all duration-300">
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="text-lg">{title}</CardTitle>
                        <CardDescription className="mt-2">{description}</CardDescription>
                    </div>
                    <Icon className="h-6 w-6 text-primary shrink-0 mt-1" />
                </div>
            </CardHeader>
        </Card>
    )
}

function UniversityCard({ name, discount }: { name: string; discount: string }) {
    return (
        <Card className="relative overflow-hidden border-primary/30 bg-linear-to-br from-primary/5 to-primary/10 hover:border-primary/60 transition-all duration-300">
            <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="text-lg">{name}</CardTitle>
                    </div>
                    <Badge className="bg-primary/20 text-primary hover:bg-primary/30">{discount}</Badge>
                </div>
            </CardHeader>
        </Card>
    )
}

export function StudentsPage() {
    const [email, setEmail] = useState("")
    const [subscribed, setSubscribed] = useState(false)

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault()
        if (email) {
            setSubscribed(true)
            setEmail("")
            // Reset after 3 seconds
            setTimeout(() => setSubscribed(false), 3000)
        }
    }

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-border/50 bg-linear-to-b from-background via-background to-primary/5 px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl min-h-[45vh] flex flex-col items-center justify-center">
                    <div className="text-center">
                        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            Presentations Made Simple for Students
                        </h1>
                        <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-8">
                            Stop wasting hours on presentation design. Focus on what matters—learning and creating great content. Chitrolekha makes it effortless.
                        </p>
                        <Button size="lg" className="gap-2" asChild>
                            <Link href="/generate">
                                <Sparkles className="h-4 w-4" />
                                Get Started Free
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-3">Why Students Love Chitrolekha</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Designed specifically for students who need to create great presentations without the design headaches.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {studentBenefits.map((benefit, idx) => (
                            <BenefitCard
                                key={idx}
                                icon={benefit.icon}
                                title={benefit.title}
                                description={benefit.description}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases Section */}
            <section className="border-y border-border/50 bg-muted/30 px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-3">Perfect For Every Academic Need</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Whether it's a thesis defense, class assignment, or research presentation—we've got you covered.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {useCases.map((useCase, idx) => (
                            <UseCaseCard
                                key={idx}
                                title={useCase.title}
                                description={useCase.description}
                                icon={useCase.icon}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Student Discount Section */}
            <section className="px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center mb-12">
                        <div className="mb-4 inline-block">
                            <Badge className="bg-primary/20 text-primary text-base py-1.5 px-3">
                                🎓 Student Discounts
                            </Badge>
                        </div>
                        <h2 className="text-3xl font-bold mb-3">Special Discounts for Enrolled Students</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            If you're enrolled in a recognized university, get exclusive discounts on your subscription. Just verify your student status using your university email.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 mb-12">
                        {universities.map((uni, idx) => (
                            <UniversityCard
                                key={idx}
                                name={uni.name}
                                discount={uni.discount}
                            />
                        ))}
                    </div>

                    {/* How to Verify Section */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mt-16">
                        <Card className="border-border/50 bg-card/50 backdrop-blur">
                            <CardHeader>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                                        1
                                    </div>
                                    <CardTitle className="text-lg">Sign Up</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Create your Chitrolekha account using your university email address.
                                </CardDescription>
                            </CardContent>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur">
                            <CardHeader>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                                        2
                                    </div>
                                    <CardTitle className="text-lg">Verify</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    We'll automatically verify your student status when you use a verified university email domain.
                                </CardDescription>
                            </CardContent>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur">
                            <CardHeader>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                                        3
                                    </div>
                                    <CardTitle className="text-lg">Enjoy Discount</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Your student discount is automatically applied to your account. Start creating presentations!
                                </CardDescription>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Testimonials-like Section */}
            <section className="border-y border-border/50 bg-linear-to-r from-primary/5 via-transparent to-primary/5 px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-3">What Students Say</h2>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <Card className="border-border/50 bg-card/50 backdrop-blur">
                            <CardHeader>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                                </div>
                                <CardTitle className="text-lg">"Saved me hours!"</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base">
                                    "I used to spend days creating presentations. Now I get professional slides in minutes. Highly recommended!"
                                </CardDescription>
                                <p className="mt-4 text-sm font-medium">— Anonymous</p>
                            </CardContent>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur">
                            <CardHeader>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                                </div>
                                <CardTitle className="text-lg">"Got a better grade!"</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base">
                                    "My thesis presentation looked so professional. My professor commented on how well-designed it was!"
                                </CardDescription>
                                <p className="mt-4 text-sm font-medium">— Anonymous</p>
                            </CardContent>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur">
                            <CardHeader>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-2xl">⭐⭐⭐⭐⭐</span>
                                </div>
                                <CardTitle className="text-lg">"Makes teamwork easy"</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base">
                                    "Our group project presentations are now consistent and professional. Game changer for group work!"
                                </CardDescription>
                                <p className="mt-4 text-sm font-medium">— Anonymous</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
                        Stay Updated with Student Tips
                    </h2>
                    <p className="mb-8 text-lg text-muted-foreground">
                        Get exclusive tips, tutorials, and offers sent directly to your inbox. Plus, stay informed about new student discounts!
                    </p>
                    <p className="mb-8 text-sm text-muted-foreground">
                        fyi, this feature does not work yet :)
                    </p>

                    <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row sm:gap-2">
                        <input
                            type="email"
                            placeholder="your.email@university.edu"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                        <Button type="submit" size="lg">
                            Subscribe
                        </Button>
                    </form>

                    {subscribed && (
                        <div className="mt-4 flex items-center justify-center gap-2 text-green-600">
                            <CheckCircle className="h-5 w-5" />
                            <p>Thanks for subscribing! Check your email soon.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="border-t border-border/50 bg-linear-to-b from-primary/5 to-background px-4 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
                        Ready to Ace Your Presentations?
                    </h2>
                    <p className="mb-8 text-lg text-muted-foreground">
                        Join thousands of students already using Chitrolekha. Create your first presentation today!
                    </p>
                    <Button size="lg" className="gap-2" asChild>
                        <Link href="/generate">
                            <GraduationCap className="h-4 w-4" />
                            Start Creating for Free
                        </Link>
                    </Button>
                </div>
            </section>
        </div>
    )
}
