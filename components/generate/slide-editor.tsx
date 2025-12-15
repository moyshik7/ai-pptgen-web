"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Plus,
    Trash2,
    ChevronUp,
    ChevronDown,
    Download,
    Loader2,
    Edit2,
    Palette,
    Eye,
    FileText,
} from "lucide-react"
import { generatePPTX, generatePDF } from "@/lib/pptx-generator"
import { toast } from "sonner"

interface Slide {
    layout: string
    title: string
    type?: string
    content?: string[]
    speaker_notes?: string
}

interface SlideData {
    title: string
    imagequery?: string
    slides: Slide[]
}

interface SlideEditorProps {
    slideData: SlideData
    onDownload?: (fileName: string) => void
}

const AVAILABLE_THEMES = [
    { value: "modern", label: "Modern" },
    { value: "gradient", label: "Gradient" },
    { value: "pastel", label: "Pastel" },
    { value: "dark", label: "Dark" },
    { value: "pink", label: "Pink" },
    { value: "leaves", label: "Leaves" },
    { value: "medical", label: "Medical" },
    { value: "vintage", label: "Vintage" },
] as const

export function SlideEditor({ slideData, onDownload }: SlideEditorProps) {
    const [slides, setSlides] = useState<Slide[]>(slideData.slides)
    const [presentationTitle, setPresentationTitle] = useState(slideData.title)
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
    const [isDownloading, setIsDownloading] = useState(false)
    const [isEditingTitle, setIsEditingTitle] = useState(false)
    const [selectedTheme, setSelectedTheme] = useState<
        | "modern"
        | "gradient"
        | "pastel"
        | "dark"
        | "pink"
        | "leaves"
        | "medical"
        | "vintage"
    >("modern")
    const [isPreviewOpen, setIsPreviewOpen] = useState(false)
    const [previewSlideIndex, setPreviewSlideIndex] = useState(0)

    const currentSlide = slides[currentSlideIndex]

    const updateSlide = (updates: Partial<Slide>) => {
        const newSlides = [...slides]
        newSlides[currentSlideIndex] = { ...currentSlide, ...updates }
        setSlides(newSlides)
    }

    const updateSlideTitle = (title: string) => {
        updateSlide({ title })
    }

    const updateSlideContent = (content: string[]) => {
        updateSlide({ content })
    }

    const updateSpeakerNotes = (notes: string) => {
        updateSlide({ speaker_notes: notes })
    }

    const addContentItem = () => {
        const newContent = [...(currentSlide.content || []), ""]
        updateSlideContent(newContent)
    }

    const removeContentItem = (index: number) => {
        const newContent =
            currentSlide.content?.filter((_, i) => i !== index) || []
        updateSlideContent(newContent)
    }

    const updateContentItem = (index: number, value: string) => {
        const newContent = [...(currentSlide.content || [])]
        newContent[index] = value
        updateSlideContent(newContent)
    }

    const addSlide = () => {
        const newSlide: Slide = {
            layout: "BODY",
            title: `Slide ${slides.length + 1}`,
            type: "BULLETS",
            content: ["New content"],
            speaker_notes: "",
        }
        const newSlides = [...slides, newSlide]
        setSlides(newSlides)
        setCurrentSlideIndex(newSlides.length - 1)
    }

    const deleteSlide = (index: number) => {
        if (slides.length === 1) {
            toast.error("Cannot delete the last slide")
            return
        }
        const newSlides = slides.filter((_, i) => i !== index)
        setSlides(newSlides)
        if (currentSlideIndex >= newSlides.length) {
            setCurrentSlideIndex(newSlides.length - 1)
        }
    }

    const moveSlideUp = (index: number) => {
        if (index === 0) return
        const newSlides = [...slides]
        ;[newSlides[index], newSlides[index - 1]] = [
            newSlides[index - 1],
            newSlides[index],
        ]
        setSlides(newSlides)
        setCurrentSlideIndex(index - 1)
    }

    const moveSlideDown = (index: number) => {
        if (index === slides.length - 1) return
        const newSlides = [...slides]
        ;[newSlides[index], newSlides[index + 1]] = [
            newSlides[index + 1],
            newSlides[index],
        ]
        setSlides(newSlides)
        setCurrentSlideIndex(index + 1)
    }

    const handleDownloadPPTX = async () => {
        setIsDownloading(true)
        try {
            const fileName = `${presentationTitle || "presentation"}.pptx`
            await generatePPTX({
                slideData: {
                    title: presentationTitle,
                    imagequery: slideData.imagequery,
                    slides,
                },
                theme: selectedTheme,
                fileName,
            })
            toast.success("Presentation downloaded as PPTX!")
            onDownload?.(fileName)
        } catch (error) {
            console.error("Download error:", error)
            toast.error("Failed to download presentation. Please try again.")
        } finally {
            setIsDownloading(false)
        }
    }

    const handleDownloadPDF = async () => {
        setIsDownloading(true)
        try {
            const fileName = `${presentationTitle || "presentation"}.pdf`
            await generatePDF({
                slideData: {
                    title: presentationTitle,
                    imagequery: slideData.imagequery,
                    slides,
                },
                theme: selectedTheme,
                fileName,
            })
            toast.success("Presentation downloaded as PDF!")
            onDownload?.(fileName)
        } catch (error) {
            console.error("PDF download error:", error)
            toast.error("Failed to download as PDF. Please try again.")
        } finally {
            setIsDownloading(false)
        }
    }

    return (
        <div className="flex h-screen flex-col overflow-hidden p-4 lg:p-6">
            {/* Header with title and download */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4 shrink-0">
                <div className="flex-1">
                    {isEditingTitle ? (
                        <div className="flex items-center gap-2">
                            <Input
                                value={presentationTitle}
                                onChange={(e) =>
                                    setPresentationTitle(e.target.value)
                                }
                                className="text-xl font-bold"
                                onBlur={() => setIsEditingTitle(false)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter")
                                        setIsEditingTitle(false)
                                }}
                                autoFocus
                            />
                            <Edit2 className="h-4 w-4 text-muted-foreground" />
                        </div>
                    ) : (
                        <button
                            onClick={() => setIsEditingTitle(true)}
                            className="flex items-center gap-2 hover:opacity-70"
                        >
                            <h2 className="text-xl font-bold">
                                {presentationTitle}
                            </h2>
                            <Edit2 className="h-4 w-4 text-muted-foreground" />
                        </button>
                    )}
                    <p className="text-sm text-muted-foreground">
                        {slides.length} slides total
                    </p>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                        <Button
                            onClick={() => setIsPreviewOpen(true)}
                            variant="outline"
                            className="gap-2"
                            size="lg"
                        >
                            <Eye className="h-4 w-4" />
                            Preview
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    disabled={isDownloading}
                                    className="gap-2"
                                    size="lg"
                                >
                                    {isDownloading ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Downloading...
                                        </>
                                    ) : (
                                        <>
                                            <Download className="h-4 w-4" />
                                            Download
                                        </>
                                    )}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                    onClick={handleDownloadPPTX}
                                    disabled={isDownloading}
                                >
                                    <Download className="mr-2 h-4 w-4" />
                                    Download as PPTX
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={handleDownloadPDF}
                                    disabled={isDownloading}
                                >
                                    <FileText className="mr-2 h-4 w-4" />
                                    Download as PDF
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div className="flex items-center gap-2">
                        <Palette className="h-4 w-4 text-muted-foreground" />
                        <Select
                            value={selectedTheme}
                            onValueChange={(value: any) =>
                                setSelectedTheme(value)
                            }
                        >
                            <SelectTrigger className="w-44">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {AVAILABLE_THEMES.map((theme) => (
                                    <SelectItem
                                        key={theme.value}
                                        value={theme.value}
                                    >
                                        {theme.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            <div className="flex flex-1 gap-6 overflow-hidden min-h-0 flex-col lg:flex-row">
                {/* Slides List - Desktop */}
                <div className="hidden lg:flex w-64 rounded-lg border border-border bg-muted/30 flex-col overflow-hidden shrink-0">
                    <div className="flex items-center justify-between shrink-0 gap-2 p-4 pb-2">
                        <h3 className="font-semibold">Slides</h3>
                        <Button
                            onClick={addSlide}
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0"
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
                        {slides.map((slide, index) => (
                            <div
                                key={index}
                                className={`group rounded-lg border-2 p-3 transition-all ${
                                    currentSlideIndex === index
                                        ? "border-primary bg-primary/10"
                                        : "border-border hover:border-primary/50"
                                }`}
                            >
                                <button
                                    onClick={() => setCurrentSlideIndex(index)}
                                    className="w-full text-left"
                                >
                                    <div className="text-sm font-medium line-clamp-2">
                                        {slide.title}
                                    </div>
                                    <div className="mt-1 text-xs text-muted-foreground">
                                        Slide {index + 1}
                                    </div>
                                </button>

                                {currentSlideIndex === index && (
                                    <div className="mt-3 flex gap-1 border-t border-border pt-2">
                                        <Button
                                            onClick={() => moveSlideUp(index)}
                                            disabled={index === 0}
                                            size="sm"
                                            variant="ghost"
                                            className="h-7 w-7 p-0"
                                        >
                                            <ChevronUp className="h-3 w-3" />
                                        </Button>
                                        <Button
                                            onClick={() => moveSlideDown(index)}
                                            disabled={
                                                index === slides.length - 1
                                            }
                                            size="sm"
                                            variant="ghost"
                                            className="h-7 w-7 p-0"
                                        >
                                            <ChevronDown className="h-3 w-3" />
                                        </Button>
                                        <Button
                                            onClick={() => deleteSlide(index)}
                                            disabled={slides.length === 1}
                                            size="sm"
                                            variant="ghost"
                                            className="ml-auto h-7 w-7 p-0 text-destructive hover:text-destructive"
                                        >
                                            <Trash2 className="h-3 w-3" />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Editor Panel */}
                <div className="flex-1 space-y-4 overflow-y-auto min-h-0">
                    {currentSlide && (
                        <>
                            {/* Slide Title */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">
                                        Slide Title
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Input
                                        value={currentSlide.title}
                                        onChange={(e) =>
                                            updateSlideTitle(e.target.value)
                                        }
                                        placeholder="Enter slide title"
                                        className="text-lg font-semibold"
                                    />
                                </CardContent>
                            </Card>

                            {/* Slide Type and Content */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">
                                        Content
                                    </CardTitle>
                                    <CardDescription>
                                        Layout:{" "}
                                        <Badge className="ml-2">
                                            {currentSlide.layout}
                                        </Badge>
                                        {currentSlide.type && (
                                            <>
                                                {" "}
                                                | Type:{" "}
                                                <Badge className="ml-2">
                                                    {currentSlide.type}
                                                </Badge>
                                            </>
                                        )}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    {currentSlide.content &&
                                    currentSlide.content.length > 0 ? (
                                        <>
                                            {currentSlide.content.map(
                                                (item, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex gap-2"
                                                    >
                                                        <Textarea
                                                            value={item}
                                                            onChange={(e) =>
                                                                updateContentItem(
                                                                    index,
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            placeholder={`${
                                                                currentSlide.type ===
                                                                "BULLETS"
                                                                    ? "Bullet point"
                                                                    : "Paragraph"
                                                            } ${index + 1}`}
                                                            className="min-h-20 flex-1 text-sm"
                                                        />
                                                        <Button
                                                            onClick={() =>
                                                                removeContentItem(
                                                                    index
                                                                )
                                                            }
                                                            size="sm"
                                                            variant="ghost"
                                                            className="mt-1 h-8 p-0 text-destructive hover:text-destructive"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                )
                                            )}
                                            <Button
                                                onClick={addContentItem}
                                                variant="outline"
                                                className="w-full"
                                            >
                                                <Plus className="mr-2 h-4 w-4" />
                                                Add{" "}
                                                {currentSlide.type === "BULLETS"
                                                    ? "Bullet"
                                                    : "Paragraph"}
                                            </Button>
                                        </>
                                    ) : (
                                        <div className="text-sm text-muted-foreground">
                                            {currentSlide.layout === "TITLE"
                                                ? "Title slide has no content"
                                                : "No content items"}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Speaker Notes */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">
                                        Speaker Notes
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Textarea
                                        value={currentSlide.speaker_notes || ""}
                                        onChange={(e) =>
                                            updateSpeakerNotes(e.target.value)
                                        }
                                        placeholder="Add speaker notes for this slide..."
                                        className="min-h-24"
                                    />
                                </CardContent>
                            </Card>
                        </>
                    )}
                </div>
            </div>

            {/* Slides List - Mobile/Tablet */}
            <div className="w-full lg:hidden rounded-lg border border-white flex flex-col overflow-hidden h-48 shrink-0 mt-5">
                <div className="flex items-center justify-between shrink-0 gap-2 p-4 pb-2">
                    <h3 className="font-semibold">Slides</h3>
                    <Button
                        onClick={addSlide}
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0"
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>

                <div className="flex-1 overflow-x-auto px-4 pb-4 flex gap-2 snap-x snap-mandatory">
                    {slides.map((slide, index) => (
                        <div
                            key={index}
                            onClick={() => setCurrentSlideIndex(index)}
                            className={`shrink-0 w-32 rounded-lg border-2 p-3 transition-all cursor-pointer snap-center border-white ${
                                currentSlideIndex === index
                                    ? "border-primary bg-primary/10"
                                    : "border-border hover:border-primary/50"
                            }`}
                        >
                            <div className="text-sm font-medium line-clamp-2">
                                {slide.title}
                            </div>
                            <div className="mt-1 text-xs text-muted-foreground">
                                Slide {index + 1}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Preview Modal */}
            {isPreviewOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                            <div>
                                <CardTitle className="text-2xl">
                                    {presentationTitle}
                                </CardTitle>
                                <CardDescription>
                                    Slide {previewSlideIndex + 1} of{" "}
                                    {slides.length}
                                </CardDescription>
                            </div>
                            <Button
                                onClick={() => setIsPreviewOpen(false)}
                                variant="ghost"
                                className="h-8 w-8 p-0"
                            >
                                ✕
                            </Button>
                        </CardHeader>
                        <CardContent className="flex-1 overflow-auto bg-muted/30 rounded-lg p-8">
                            {slides[previewSlideIndex] && (
                                <div className="space-y-4">
                                    <h2 className="text-3xl font-bold text-foreground">
                                        {slides[previewSlideIndex].title}
                                    </h2>
                                    {slides[previewSlideIndex].content &&
                                        slides[previewSlideIndex].content
                                            .length > 0 && (
                                            <div className="mt-6 space-y-3">
                                                {slides[
                                                    previewSlideIndex
                                                ].content.map((item, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="flex gap-3"
                                                    >
                                                        <div className="h-2 w-2 mt-2 rounded-full bg-primary shrink-0" />
                                                        <p className="text-lg text-foreground">
                                                            {item}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    {slides[previewSlideIndex]
                                        .speaker_notes && (
                                        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                            <p className="text-sm font-semibold text-yellow-900">
                                                Speaker Notes:
                                            </p>
                                            <p className="text-sm text-yellow-800 mt-2">
                                                {
                                                    slides[previewSlideIndex]
                                                        .speaker_notes
                                                }
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                        <div className="flex items-center justify-between gap-4 p-4 border-t">
                            <Button
                                onClick={() =>
                                    setPreviewSlideIndex(
                                        Math.max(0, previewSlideIndex - 1)
                                    )
                                }
                                disabled={previewSlideIndex === 0}
                                variant="outline"
                            >
                                ← Previous
                            </Button>
                            <div className="text-sm text-muted-foreground">
                                {previewSlideIndex + 1} / {slides.length}
                            </div>
                            <Button
                                onClick={() =>
                                    setPreviewSlideIndex(
                                        Math.min(
                                            slides.length - 1,
                                            previewSlideIndex + 1
                                        )
                                    )
                                }
                                disabled={
                                    previewSlideIndex === slides.length - 1
                                }
                                variant="outline"
                            >
                                Next →
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    )
}
