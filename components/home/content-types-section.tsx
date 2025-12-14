import { Card, CardContent } from "@/components/ui/card"
import {
    BookOpen,
    Globe,
    Code,
    Stethoscope,
    Briefcase,
    Microscope,
    GraduationCap,
    BarChart3,
} from "lucide-react"

const contentTypes = [
    {
        name: "Literature",
        description: "Essays, novels, and literary analysis",
        icon: BookOpen,
    },
    {
        name: "Geography",
        description: "Maps, regions, and locations",
        icon: Globe,
    },
    {
        name: "Coding",
        description: "Programming concepts and tutorials",
        icon: Code,
    },
    {
        name: "Medical",
        description: "Healthcare and medical research",
        icon: Stethoscope,
    },
    {
        name: "Business Proposals",
        description: "Corporate strategies and plans",
        icon: Briefcase,
    },
    {
        name: "Science & Research",
        description: "Experimental data and findings",
        icon: Microscope,
    },
    {
        name: "Education",
        description: "Academic lectures and courses",
        icon: GraduationCap,
    },
    {
        name: "Analytics",
        description: "Data visualization and reports",
        icon: BarChart3,
    },
]

export function ContentTypesSection() {
    return (
        <section className="py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold sm:text-4xl">
                        Create Any Content Type
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Generate presentations for virtually any subject matter
                        or industry
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {contentTypes.map((type, index) => {
                        const IconComponent = type.icon
                        return (
                            <Card
                                key={index}
                                className="group border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
                            >
                                <CardContent className="flex flex-col items-center p-6 text-center">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-primary/10">
                                        <IconComponent className="h-8 w-8 text-primary" />
                                    </div>
                                    <h3 className="mt-4 text-sm font-semibold">
                                        {type.name}
                                    </h3>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {type.description}
                                    </p>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>

                {/* Additional Info */}
                <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center">
                    <h3 className="text-xl font-semibold">
                        Unlimited Possibilities
                    </h3>
                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        With AI-powered content generation, you can create
                        professional presentations for any topic. Whether you're
                        presenting academic research, business proposals, or
                        creative content, Chitrolekha adapts to your needs.
                    </p>
                </div>
            </div>
        </section>
    )
}
