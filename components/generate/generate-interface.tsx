"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
    Send,
    Loader2,
} from "lucide-react"
import { toast } from "sonner"
import { SlideEditor } from "./slide-editor"
import Image from "next/image"
import { Navbar } from "../navbar"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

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
    const { token } = useAuth()
    const [inputText, setInputText] = useState("")
    const [isGenerating, setIsGenerating] = useState(false)
    const [generatedData, setGeneratedData] =
        useState<GeneratedPresentation | null>(null)

    const handleGenerate = async () => {
        if (!inputText.trim()) {
            toast.error("Please enter some text to generate a presentation")
            return
        }

        setIsGenerating(true)
        setGeneratedData(null)

        try {
            const generateResponse = await fetch(
                `${API_BASE_URL}/api/generate/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        userText: inputText,
                    }),
                }
            )

            const generateData = await generateResponse.json()
            console.log(generateData)

            if (!generateResponse.ok || !generateData.success) {
                throw new Error(
                    generateData.error ||
                        generateData.message ||
                        "Generation failed"
                )
            }

            setGeneratedData({
                downloadUrl: `${
                    generateData.slideData.title || "presentation"
                }.pptx`,
                presentationId: generateData.presentationId,
                remainingCredits: generateData.remainingCredits,
                slideData: generateData.slideData,
            })

            toast.success(
                `Presentation generated! ${generateData.remainingCredits} credits remaining.`
            )
        } catch (error) {
            console.error("Generation error:", error)
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to generate presentation. Please try again."
            )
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
        <div className="flex min-h-screen bg-[#dae2f8] bg-linear-to-r from-[#dae2f8] to-[#d6a4a4] flex-col">
            <Navbar/>
            <main className="flex flex-1 flex-col">
                <div className="flex-1">
                    {generatedData ? (
                        <SlideEditor slideData={generatedData.slideData} />
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center p-8">
                            <div className="flex w-40 items-center justify-center rounded-lg">
                                <Image
                                    src="/logo.png"
                                    alt="Chitrolekha Logo"
                                    width={256}
                                    height={256}
                                />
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
                {generatedData ? <></> : <div className="border-t border-border bg-muted/30 p-4">
                    <div className="mx-auto max-w-3xl">
                        <div className="relative flex items-end gap-3 rounded-xl border border-border bg-card p-3 shadow-sm">
                            <Textarea
                                placeholder="Describe your presentation or paste your content here..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="min-h-15 max-h-50 flex-1 resize-none border-0 bg-transparent p-0 focus-visible:ring-0"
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
                }
            </main>
        </div>
    )
}
