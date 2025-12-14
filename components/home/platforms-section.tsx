import { Card, CardContent } from "@/components/ui/card"

const platforms = [
    {
        name: "Microsoft PowerPoint",
        description: "Full .pptx compatibility",
        icon: "/microsoft-powerpoint-logo-icon.jpg",
    },
    {
        name: "Google Slides",
        description: "Direct Google Workspace integration",
        icon: "/google-slides-logo-icon.jpg",
    },
    {
        name: "LibreOffice Impress",
        description: "Open source friendly",
        icon: "/libreoffice-impress-logo-icon.jpg",
    },
    {
        name: "Apple Keynote",
        description: "Mac and iOS ready",
        icon: "/apple-keynote-logo-icon.jpg",
    },
    {
        name: "PDF Export",
        description: "Universal sharing format",
        icon: "/pdf-document-logo-icon.jpg",
    },
]

export function PlatformsSection() {
    return (
        <section className="py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold sm:text-4xl">
                        Works Everywhere
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Export your presentations to all major platforms and
                        formats
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {platforms.map((platform, index) => (
                        <Card
                            key={index}
                            className="group border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
                        >
                            <CardContent className="flex flex-col items-center p-6 text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-primary/10">
                                    <img
                                        src={
                                            platform.icon || "/placeholder.svg"
                                        }
                                        alt={platform.name}
                                        className="h-10 w-10 object-contain"
                                    />
                                </div>
                                <h3 className="mt-4 text-sm font-semibold">
                                    {platform.name}
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {platform.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Additional Info */}
                <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center">
                    <h3 className="text-xl font-semibold">
                        Seamless Integration
                    </h3>
                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        No matter which presentation software you prefer,
                        Chitrolekha has you covered. Our AI generates
                        universally compatible files that look perfect on any
                        platform.
                    </p>
                </div>
            </div>
        </section>
    )
}
