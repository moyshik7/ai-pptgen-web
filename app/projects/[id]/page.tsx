"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, ArrowLeft, Download, Copy, Check } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

interface Slide {
    layout: string
    title: string
    type?: string
    content?: string[]
    speaker_notes?: string
}

interface ProjectData {
    id: string
    title: string
    promptUsed: string
    filePath: string
    createdAt: string
    slideData: {
        title: string
        imagequery?: string
        slides: Slide[]
    }
}

export default function ProjectPage() {
    const params = useParams()
    const router = useRouter()
    const { token, isAuthenticated, isLoading: authLoading } = useAuth()
    const projectId = params.id as string

    const [project, setProject] = useState<ProjectData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [copied, setCopied] = useState(false)
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0)

    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            router.push("/login")
            return
        }
    }, [isAuthenticated, authLoading, router])

    useEffect(() => {
        const fetchProject = async () => {
            if (!token || !projectId) return

            setIsLoading(true)
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/user/history?limit=100`,
                    {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )

                const data = await response.json()
                if (data.success && data.presentations) {
                    const foundProject = data.presentations.find(
                        (p: ProjectData) => p.id === projectId
                    )
                    if (foundProject) {
                        setProject(foundProject)
                    } else {
                        toast.error("Project not found")
                        router.push("/profile")
                    }
                } else {
                    toast.error(data.error || "Failed to fetch project")
                    router.push("/profile")
                }
            } catch (error) {
                console.error("Error fetching project:", error)
                toast.error("Failed to load project")
                router.push("/profile")
            } finally {
                setIsLoading(false)
            }
        }

        if (token) {
            fetchProject()
        }
    }, [token, projectId, router])

    const handleCopyPrompt = () => {
        if (project?.promptUsed) {
            navigator.clipboard.writeText(project.promptUsed)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
            toast.success("Prompt copied to clipboard")
        }
    }

    const handleDownload = () => {
        if (project?.filePath) {
            const downloadUrl = `${API_BASE_URL}${project.filePath}`
            const link = document.createElement("a")
            link.href = downloadUrl
            link.download = `${project.title}.pptx`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            toast.success("Download started")
        }
    }

    if (authLoading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    if (!isAuthenticated) {
        return null
    }

    if (isLoading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Loading project...</p>
            </div>
        )
    }

    if (!project) {
        return (
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold">
                            Project not found
                        </h1>
                        <p className="mt-2 text-muted-foreground">
                            The project you're looking for doesn't exist.
                        </p>
                        <Button className="mt-4" asChild>
                            <Link href="/profile">Back to Profile</Link>
                        </Button>
                    </div>
                </main>
                <Footer />
            </div>
        )
    }

    const currentSlide = project.slideData.slides[currentSlideIndex]

    return (
        <div className="flex min-h-screen flex-col ">
            <Navbar />
            <main className="flex-1">
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/profile">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back
                                </Link>
                            </Button>
                            <div>
                                <h1 className="text-3xl font-bold">
                                    {project.title}
                                </h1>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Created{" "}
                                    {new Date(
                                        project.createdAt
                                    ).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                        <Button
                            onClick={handleDownload}
                            size="lg"
                            className="gap-2"
                        >
                            <Download className="h-4 w-4" />
                            Download PPTX
                        </Button>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            {/* Slide Preview */}
                            <Card className="mb-6">
                                <CardHeader>
                                    <CardTitle>Slide Preview</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="rounded-lg bg-linear-to-br from-primary/5 to-primary/10 p-12 text-center min-h-96 flex flex-col justify-center items-center">
                                        <div>
                                            <h2 className="text-4xl font-bold">
                                                {currentSlide?.title}
                                            </h2>
                                            {currentSlide?.content &&
                                                currentSlide.content.length >
                                                    0 && (
                                                    <div className="mt-8 text-left space-y-2">
                                                        {currentSlide.type ===
                                                        "BULLETS" ? (
                                                            <ul className="list-disc list-inside space-y-2">
                                                                {currentSlide.content.map(
                                                                    (
                                                                        item,
                                                                        i
                                                                    ) => (
                                                                        <li
                                                                            key={
                                                                                i
                                                                            }
                                                                            className="text-lg text-muted-foreground"
                                                                        >
                                                                            {
                                                                                item
                                                                            }
                                                                        </li>
                                                                    )
                                                                )}
                                                            </ul>
                                                        ) : (
                                                            <div className="space-y-4">
                                                                {currentSlide.content.map(
                                                                    (
                                                                        item,
                                                                        i
                                                                    ) => (
                                                                        <p
                                                                            key={
                                                                                i
                                                                            }
                                                                            className="text-muted-foreground"
                                                                        >
                                                                            {
                                                                                item
                                                                            }
                                                                        </p>
                                                                    )
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                    {/* Slide Navigation */}
                                    <div className="mt-6 flex items-center justify-between">
                                        <Button
                                            variant="outline"
                                            onClick={() =>
                                                setCurrentSlideIndex(
                                                    Math.max(
                                                        0,
                                                        currentSlideIndex - 1
                                                    )
                                                )
                                            }
                                            disabled={currentSlideIndex === 0}
                                        >
                                            Previous
                                        </Button>
                                        <span className="text-sm text-muted-foreground">
                                            Slide {currentSlideIndex + 1} of{" "}
                                            {project.slideData.slides.length}
                                        </span>
                                        <Button
                                            variant="outline"
                                            onClick={() =>
                                                setCurrentSlideIndex(
                                                    Math.min(
                                                        project.slideData.slides
                                                            .length - 1,
                                                        currentSlideIndex + 1
                                                    )
                                                )
                                            }
                                            disabled={
                                                currentSlideIndex ===
                                                project.slideData.slides
                                                    .length -
                                                    1
                                            }
                                        >
                                            Next
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Slide Thumbnails */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>All Slides</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                                        {project.slideData.slides.map(
                                            (slide, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() =>
                                                        setCurrentSlideIndex(
                                                            index
                                                        )
                                                    }
                                                    className={`rounded-lg border-2 p-4 text-center transition-all ${
                                                        currentSlideIndex ===
                                                        index
                                                            ? "border-primary bg-primary/10"
                                                            : "border-border hover:border-primary/50"
                                                    }`}
                                                >
                                                    <div className="text-sm font-medium line-clamp-2">
                                                        {slide.title}
                                                    </div>
                                                    <div className="mt-1 text-xs text-muted-foreground">
                                                        {index + 1}
                                                    </div>
                                                </button>
                                            )
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Project Info */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">
                                        Project Info
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Total Slides
                                        </p>
                                        <p className="text-2xl font-bold">
                                            {project.slideData.slides.length}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Created
                                        </p>
                                        <p className="text-sm font-medium">
                                            {new Date(
                                                project.createdAt
                                            ).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Time
                                        </p>
                                        <p className="text-sm font-medium">
                                            {new Date(
                                                project.createdAt
                                            ).toLocaleTimeString("en-US", {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Prompt Used */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">
                                        Generation Prompt
                                    </CardTitle>
                                    <CardDescription>
                                        The prompt used to generate this
                                        presentation
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <p className="rounded-lg bg-muted p-3 text-sm">
                                            {project.promptUsed}
                                        </p>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="w-full gap-2"
                                            onClick={handleCopyPrompt}
                                        >
                                            {copied ? (
                                                <>
                                                    <Check className="h-4 w-4" />
                                                    Copied
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="h-4 w-4" />
                                                    Copy Prompt
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Slide Info */}
                            {currentSlide && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg">
                                            Slide Details
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Layout
                                            </p>
                                            <Badge variant="secondary">
                                                {currentSlide.layout}
                                            </Badge>
                                        </div>
                                        {currentSlide.type && (
                                            <div>
                                                <p className="text-sm text-muted-foreground">
                                                    Content Type
                                                </p>
                                                <Badge>
                                                    {currentSlide.type}
                                                </Badge>
                                            </div>
                                        )}
                                        {currentSlide.speaker_notes && (
                                            <div>
                                                <p className="text-sm text-muted-foreground">
                                                    Speaker Notes
                                                </p>
                                                <p className="mt-2 text-sm italic text-muted-foreground">
                                                    {currentSlide.speaker_notes}
                                                </p>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
