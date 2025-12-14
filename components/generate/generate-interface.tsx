"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    Sparkles,
    Send,
    FileText,
    Home,
    LogOut,
    Plus,
    Loader2,
    ChevronLeft,
    ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { PresentationPreview } from "./presentation-preview"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

interface PresentationPreviewProps {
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
                content: string[];
                speaker_notes?: string;
            }[]
        }
        downloadUrl: string
    }
}

interface GeneratedPresentation {
    downloadUrl: string
    presentationId: string
    remainingCredits: number
    slideData: {
        title: string
        imagequery?: string
        slides: Array<{
            layout: string
            title: string
            type?: string
            content?: string[]
            speaker_notes?: string
        }>
    }
}

export function GenerateInterface() {
    const { user, token, logout } = useAuth()
    const [inputText, setInputText] = useState("")
    const [isGenerating, setIsGenerating] = useState(false)
    const [generatedData, setGeneratedData] =
        useState<GeneratedPresentation | null>(null)
    const [sidebarOpen, setSidebarOpen] = useState(true)

    const handleGenerate = async () => {
        if (!inputText.trim()) {
            toast.error("Please enter some text to generate a presentation")
            return
        }

        setIsGenerating(true)
        setGeneratedData(null)

        try {
            // Step 1: Generate slide JSON from prompt
            const generateResponse = await fetch(`${API_BASE_URL}/api/generate/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    userText: inputText,
                }),
            })

            const generateData = await generateResponse.json()
            console.log(generateData)

            if (!generateResponse.ok || !generateData.success) {
                throw new Error(generateData.error || generateData.message || "Generation failed")
            }

            // Step 2: Generate PPTX from slide JSON
            const pptxResponse = await fetch(`${API_BASE_URL}/api/pptx/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    slideData: generateData.slideData,
                    theme: "modern",
                    promptUsed: inputText,
                }),
            })

            const pptxData = await pptxResponse.json()

            if (!pptxResponse.ok || !pptxData.success) {
                throw new Error(pptxData.error || pptxData.message || "PPTX generation failed")
            }

            setGeneratedData({
                downloadUrl: pptxData.downloadUrl,
                presentationId: pptxData.presentationId,
                remainingCredits: generateData.remainingCredits,
                slideData: generateData.slideData,
            })
            
            toast.success(`Presentation generated! ${generateData.remainingCredits} credits remaining.`)
        } catch (error) {
            console.error("Generation error:", error)
            toast.error(error instanceof Error ? error.message : "Failed to generate presentation. Please try again.")
        } finally {
            setIsGenerating(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleGenerate()
        }
    }

    return (
        <div className="flex h-screen bg-background">
            {/* Sidebar */}
            <aside
                className={`${
                    sidebarOpen ? "w-64" : "w-0"
                } flex flex-col border-r border-border bg-muted/30 transition-all duration-300 overflow-hidden`}
            >
                <div className="flex h-16 items-center justify-between border-b border-border px-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                            <Sparkles className="h-4 w-4 text-primary-foreground" />
                        </div>
                        <span className="font-bold">Chitrolekha</span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                    <Button
                        variant="outline"
                        className="w-full justify-start gap-2 bg-transparent"
                        onClick={() => {
                            setInputText("")
                            setGeneratedData(null)
                        }}
                    >
                        <Plus className="h-4 w-4" />
                        New Presentation
                    </Button>

                    <div className="mt-6">
                        <p className="mb-2 text-xs font-medium uppercase text-muted-foreground">
                            Quick Actions
                        </p>
                        <div className="space-y-1">
                            <Button
                                variant="ghost"
                                className="w-full justify-start"
                                asChild
                            >
                                <Link href="/">
                                    <Home className="mr-2 h-4 w-4" />
                                    Home
                                </Link>
                            </Button>
                            <Button
                                variant="ghost"
                                className="w-full justify-start"
                                asChild
                            >
                                <Link href="/profile">
                                    <FileText className="mr-2 h-4 w-4" />
                                    My Projects
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* User section */}
                <div className="border-t border-border p-4">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage
                                src={user?.avatar || "/placeholder.svg"}
                            />
                            <AvatarFallback className="bg-primary text-primary-foreground">
                                {user?.username?.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 truncate">
                            <p className="text-sm font-medium truncate">
                                {user?.username}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                                {user?.email}
                            </p>
                        </div>
                        <Button variant="ghost" size="icon" onClick={logout}>
                            <LogOut className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Toggle sidebar button */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-r-lg border border-l-0 border-border bg-background p-1.5 text-muted-foreground hover:text-foreground transition-all"
                style={{ left: sidebarOpen ? "256px" : "0" }}
            >
                {sidebarOpen ? (
                    <ChevronLeft className="h-4 w-4" />
                ) : (
                    <ChevronRight className="h-4 w-4" />
                )}
            </button>

            {/* Main Content */}
            <main className="flex flex-1 flex-col">
                {/* Content Area */}
                <div className="flex-1 overflow-y-auto">
                    {generatedData ? (
                        <PresentationPreview data={{
                            success: true,
                            message: "Presentation generated successfully",
                            slideData: generatedData.slideData,
                            downloadUrl: generatedData.downloadUrl
                        }} />
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center p-8">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                                <Sparkles className="h-8 w-8 text-primary" />
                            </div>
                            <h1 className="mt-6 text-2xl font-bold">
                                Create a Presentation
                            </h1>
                            <p className="mt-2 max-w-md text-center text-muted-foreground">
                                Enter your text, thesis, or document content
                                below and let AI transform it into a
                                professional presentation.
                            </p>

                            {/* Example prompts */}
                            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
                                {[
                                    "Create a 5 slide presentation about artificial intelligence",
                                    "Generate slides for a marketing strategy proposal",
                                    "Make a presentation about climate change impacts",
                                    "Create an educational presentation about the solar system",
                                ].map((prompt, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setInputText(prompt)}
                                        className="rounded-lg border border-border bg-card p-3 text-left text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
                                    >
                                        {prompt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div className="border-t border-border bg-muted/30 p-4">
                    <div className="mx-auto max-w-3xl">
                        <div className="relative flex items-end gap-3 rounded-xl border border-border bg-card p-3 shadow-sm">
                            <Textarea
                                placeholder="Describe your presentation or paste your content here..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="min-h-[60px] max-h-[200px] flex-1 resize-none border-0 bg-transparent p-0 focus-visible:ring-0"
                                disabled={isGenerating}
                            />
                            <Button
                                onClick={handleGenerate}
                                disabled={isGenerating || !inputText.trim()}
                                size="icon"
                                className="shrink-0"
                            >
                                {isGenerating ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    <Send className="h-4 w-4" />
                                )}
                            </Button>
                        </div>
                        <p className="mt-2 text-center text-xs text-muted-foreground">
                            Press Enter to generate, Shift+Enter for new line
                        </p>
                    </div>
                </div>
            </main>
        </div>
    )
}
