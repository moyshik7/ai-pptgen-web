import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Zap, Clock, CheckCircle2 } from "lucide-react"

const researchFeatures = [
    {
        icon: Search,
        title: "Deep Research",
        description: "Our AI conducts comprehensive research on any topic",
    },
    {
        icon: Zap,
        title: "Instant Analysis",
        description: "Analyze complex information in seconds",
    },
    {
        icon: Clock,
        title: "Save Hours",
        description:
            "Generate complete research-backed presentations instantly",
    },
    {
        icon: CheckCircle2,
        title: "Accuracy Verified",
        description: "AI-verified facts and citations included",
    },
]

export function DeepResearchSection() {
    return (
        <section className="border-t border-border bg-gradient-to-b from-primary/5 to-transparent py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 lg:items-center">
                    {/* Left Content */}
                    <div>
                        <h2 className="text-3xl font-bold sm:text-4xl">
                            About to Miss Deadline?
                        </h2>
                        <p className="mt-6 text-lg text-muted-foreground">
                            Use our{" "}
                            <span className="font-semibold text-foreground">
                                Deep Research Tool
                            </span>{" "}
                            and generate a professional presentation in minutes,
                            not hours.
                        </p>

                        <div className="mt-8 space-y-4">
                            {researchFeatures.map((feature, index) => {
                                const IconComponent = feature.icon
                                return (
                                    <div key={index} className="flex gap-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                                            <IconComponent className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">
                                                {feature.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="mt-8 flex gap-4">
                            <Button className="rounded-full">
                                Get Started Now
                            </Button>
                            <Button variant="outline" className="rounded-full">
                                Learn More
                            </Button>
                        </div>
                    </div>

                    {/* Right Visual */}
                    <div className="relative">
                        <Card className="border-border bg-card">
                            <CardContent className="p-8">
                                <div className="space-y-4">
                                    <div className="h-4 w-3/4 rounded bg-muted"></div>
                                    <div className="h-4 rounded bg-muted"></div>
                                    <div className="h-4 w-5/6 rounded bg-muted"></div>

                                    <div className="pt-6">
                                        <div className="h-3 w-1/2 rounded bg-primary/20"></div>
                                        <div className="mt-2 space-y-2">
                                            <div className="h-3 rounded bg-muted/50"></div>
                                            <div className="h-3 rounded bg-muted/50"></div>
                                            <div className="h-3 w-4/5 rounded bg-muted/50"></div>
                                        </div>
                                    </div>

                                    <div className="pt-6">
                                        <div className="h-3 w-1/2 rounded bg-primary/20"></div>
                                        <div className="mt-2 space-y-2">
                                            <div className="h-3 rounded bg-muted/50"></div>
                                            <div className="h-3 rounded bg-muted/50"></div>
                                            <div className="h-3 w-4/5 rounded bg-muted/50"></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute -bottom-4 -right-4 h-20 w-20 rounded-full bg-primary/10 blur-3xl"></div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}
