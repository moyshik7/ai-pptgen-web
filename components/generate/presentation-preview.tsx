"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Download,
    ChevronLeft,
    ChevronRight,
    FileText,
    Maximize2,
} from "lucide-react"

interface PresentationPreviewProps {
    data: {
        downloadUrl: string
        meta?: {
            title?: string
            slides?: Array<{
                title: string
                content: string[]
            }>
        }
    }
}

// Mock slides for preview - in production, this would come from the API meta
const mockSlides = [
    {
        title: "Introduction to AI",
        content: [
            "What is Artificial Intelligence?",
            "History and Evolution",
            "Current State of AI",
        ],
    },
    {
        title: "Key Concepts",
        content: [
            "Machine Learning",
            "Deep Learning",
            "Neural Networks",
            "Natural Language Processing",
        ],
    },
    {
        title: "Applications",
        content: ["Healthcare", "Finance", "Transportation", "Entertainment"],
    },
    {
        title: "Benefits & Challenges",
        content: [
            "Increased Efficiency",
            "Cost Reduction",
            "Ethical Considerations",
            "Job Displacement Concerns",
        ],
    },
    {
        title: "Future Outlook",
        content: [
            "Emerging Trends",
            "Predictions for 2030",
            "Recommendations",
            "Conclusion",
        ],
    },
]

export function PresentationPreview({ data }: PresentationPreviewProps) {
    const slides = data.meta?.slides || mockSlides
    const [currentSlide, setCurrentSlide] = useState(0)

    const goToPrevious = () => {
        setCurrentSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1))
    }

    const goToNext = () => {
        setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0))
    }

    const handleDownload = () => {
        window.open(data.downloadUrl, "_blank")
    }

    return (
        <div className="flex h-full flex-col p-6">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold">
                        {data.meta?.title || "Generated Presentation"}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {slides.length} slides generated
                    </p>
                </div>
                <Button onClick={handleDownload} className="gap-2">
                    <Download className="h-4 w-4" />
                    Download PowerPoint
                </Button>
            </div>

            {/* Preview Area */}
            <div className="flex flex-1 gap-6">
                {/* Main Slide Preview */}
                <div className="flex flex-1 flex-col">
                    <Card className="flex-1 overflow-hidden">
                        <CardContent className="flex h-full flex-col p-0">
                            {/* Slide Content */}
                            <div className="flex flex-1 flex-col bg-gradient-to-br from-primary/5 to-accent/5 p-8">
                                <div className="mb-auto">
                                    <span className="text-xs font-medium text-muted-foreground">
                                        Slide {currentSlide + 1} of{" "}
                                        {slides.length}
                                    </span>
                                </div>
                                <div className="flex-1 flex flex-col justify-center">
                                    <h3 className="text-2xl font-bold text-foreground mb-6">
                                        {slides[currentSlide].title}
                                    </h3>
                                    <ul className="space-y-3">
                                        {slides[currentSlide].content.map(
                                            (item, index) => (
                                                <li
                                                    key={index}
                                                    className="flex items-start gap-3"
                                                >
                                                    <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                                                    <span className="text-muted-foreground">
                                                        {item}
                                                    </span>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                                <div className="mt-auto flex items-center justify-between pt-4 border-t border-border">
                                    <span className="text-xs text-muted-foreground">
                                        Chitrolekha
                                    </span>
                                    <Button variant="ghost" size="sm">
                                        <Maximize2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between border-t border-border p-4">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={goToPrevious}
                                >
                                    <ChevronLeft className="mr-1 h-4 w-4" />
                                    Previous
                                </Button>
                                <div className="flex items-center gap-2">
                                    {slides.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() =>
                                                setCurrentSlide(index)
                                            }
                                            className={`h-2 w-2 rounded-full transition-colors ${
                                                index === currentSlide
                                                    ? "bg-primary"
                                                    : "bg-muted-foreground/30"
                                            }`}
                                        />
                                    ))}
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={goToNext}
                                >
                                    Next
                                    <ChevronRight className="ml-1 h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Slide Thumbnails */}
                <div className="hidden w-48 flex-col gap-2 lg:flex">
                    <p className="text-sm font-medium">All Slides</p>
                    <div className="flex-1 space-y-2 overflow-y-auto">
                        {slides.map((slide, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`w-full rounded-lg border p-3 text-left transition-all ${
                                    index === currentSlide
                                        ? "border-primary bg-primary/5"
                                        : "border-border hover:border-primary/50"
                                }`}
                            >
                                <div className="flex items-center gap-2">
                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-xs font-medium truncate">
                                        {slide.title}
                                    </span>
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {slide.content.length} bullet points
                                </p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
