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
    Loader2,
} from "lucide-react"
import { generatePPTX } from "@/lib/pptx-generator"
import { toast } from "sonner"

/*
{
    "success": true,
    "message": "Slide JSON generated successfully from prompt",
    "slideData": {
        "title": "Our Solar System: A Journey Through Space",
        "imagequery": "Colorful illustration of the solar system with planets and stars",
        "slides": [
            {
                "layout": "TITLE",
                "title": "Our Solar System: A Journey Through Space",
                "content": [],
                "type": "BULLETS",
                "speaker_notes": "Welcome everyone to our exploration of the solar system. Today, we'll embark on a fascinating journey to discover the wonders of our cosmic neighborhood."
            }
        ]
    },
    "presentationId": "693ea413382ebe68d6099eb6",
    "remainingCredits": 0
}
*/

export interface PresentationPreviewProps {
    data: {
        success: boolean;
        message: string;
        slideData: {
            title: string;
            imagequery?: string;
            slides: {
                title: string;
                layout: string;
                type?: string;
                content?: string[];
                speaker_notes?: string;
            }[]
        }
        downloadUrl: string
    }
}

export function PresentationPreview({ data }: PresentationPreviewProps) {
    const slides = data.slideData.slides;
    const [currentSlide, setCurrentSlide] = useState(0)
    const [isDownloading, setIsDownloading] = useState(false)

    const goToPrevious = () => {
        setCurrentSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1))
    }

    const goToNext = () => {
        setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0))
    }

    const handleDownload = async () => {
        setIsDownloading(true)
        try {
            const fileName = `${data.slideData.title || "presentation"}.pptx`
            await generatePPTX({
                slideData: data.slideData,
                theme: "modern",
                fileName,
            })
            toast.success("Presentation downloaded successfully!")
        } catch (error) {
            console.error("Download error:", error)
            toast.error("Failed to download presentation. Please try again.")
        } finally {
            setIsDownloading(false)
        }
    }

    return (
        <div className="flex h-full flex-col p-6">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold">
                        {data.slideData.title || "Generated Presentation"}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {slides.length} slides generated
                    </p>
                </div>
                <Button 
                    onClick={handleDownload} 
                    className="gap-2"
                    disabled={isDownloading}
                >
                    {isDownloading ? (
                        <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Download className="h-4 w-4" />
                            Download PowerPoint
                        </>
                    )}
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
                                        {(slides[currentSlide].content || []).map(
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
                                    + {slide?.content?.length || 0}
                                </p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
