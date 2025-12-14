"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    ChevronLeft,
    ChevronRight,
    FileText,
    Wand2,
    Download,
    Palette,
    Languages,
    Clock,
} from "lucide-react"

const features = [
    {
        icon: FileText,
        title: "Text to Presentation",
        description:
            "Simply paste your text, thesis, or document content and watch as AI transforms it into a structured presentation.",
    },
    {
        icon: Wand2,
        title: "Smart Content Organization",
        description:
            "Our AI automatically organizes your content into logical slides with appropriate headings and bullet points.",
    },
    {
        icon: Palette,
        title: "Beautiful Themes",
        description:
            "Choose from professionally designed themes or let AI suggest the perfect style for your content.",
    },
    {
        icon: Download,
        title: "Multiple Export Formats",
        description:
            "Download your presentations in PowerPoint, LibreOffice, or Google Slides compatible formats.",
    },
    {
        icon: Languages,
        title: "Multi-language Support",
        description:
            "Create presentations in multiple languages including Bengali, English, Hindi, and more.",
    },
    {
        icon: Clock,
        title: "Lightning Fast",
        description:
            "Generate complete presentations in seconds, saving you hours of manual work.",
    },
]

export function FeaturesCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)

    const itemsPerView = 3
    const maxIndex = Math.max(0, features.length - itemsPerView)

    useEffect(() => {
        if (!isAutoPlaying) return

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
        }, 4000)

        return () => clearInterval(interval)
    }, [isAutoPlaying, maxIndex])

    const goToPrevious = () => {
        setIsAutoPlaying(false)
        setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
    }

    const goToNext = () => {
        setIsAutoPlaying(false)
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }

    return (
        <section className="border-t border-border bg-muted/30 py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold sm:text-4xl">
                        What We Do
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Powerful features to transform your content into
                        professional presentations
                    </p>
                </div>

                <div className="relative mt-12">
                    {/* Navigation Buttons */}
                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full lg:flex bg-transparent"
                        onClick={goToPrevious}
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full lg:flex bg-transparent"
                        onClick={goToNext}
                    >
                        <ChevronRight className="h-5 w-5" />
                    </Button>

                    {/* Carousel Container */}
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-out"
                            style={{
                                transform: `translateX(-${
                                    currentIndex * (100 / itemsPerView)
                                }%)`,
                            }}
                        >
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="w-full flex-shrink-0 px-3 md:w-1/2 lg:w-1/3"
                                >
                                    <Card className="h-full border-border bg-card transition-shadow hover:shadow-lg">
                                        <CardContent className="p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                                                <feature.icon className="h-6 w-6 text-primary" />
                                            </div>
                                            <h3 className="mt-4 text-lg font-semibold">
                                                {feature.title}
                                            </h3>
                                            <p className="mt-2 text-muted-foreground">
                                                {feature.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Mobile Navigation Dots */}
                    <div className="mt-6 flex justify-center gap-2 lg:hidden">
                        {Array.from({ length: features.length }).map(
                            (_, index) => (
                                <button
                                    key={index}
                                    className={`h-2 w-2 rounded-full transition-colors ${
                                        index === currentIndex
                                            ? "bg-primary"
                                            : "bg-border"
                                    }`}
                                    onClick={() => {
                                        setIsAutoPlaying(false)
                                        setCurrentIndex(index)
                                    }}
                                />
                            )
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
