"use client"

import { useAuth } from "@/contexts/auth-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Calendar, Clock, ExternalLink } from "lucide-react"
import Link from "next/link"

// Mock recent projects - in a real app, this would come from the backend
const recentProjects = [
    {
        id: "1",
        title: "Quarterly Business Review",
        slides: 12,
        createdAt: "2025-12-10",
        status: "completed",
    },
]

export function ProfileDemoContent() {
    const { user } = useAuth()

    return (
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {/* Profile Header */}
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <Avatar className="h-24 w-24">
                    <AvatarImage
                        src={user?.avatar || "/placeholder.svg"}
                        alt={user?.username}
                    />
                    <AvatarFallback className="bg-primary text-2xl text-primary-foreground">
                        {user?.username?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center sm:text-left">
                    <h1 className="text-2xl font-bold">{user?.username}</h1>
                    <p className="text-muted-foreground">{user?.email}</p>
                    <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                        <Badge variant="secondary">Free Plan</Badge>
                        <Badge variant="outline" className="gap-1">
                            <Calendar className="h-3 w-3" />
                            All these data are randomly generated. We are
                            working on integrating real user data.
                        </Badge>
                    </div>
                </div>
                <Button asChild>
                    <Link href="/generate">New Presentation</Link>
                </Button>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Card>
                    <CardContent className="p-4 text-center">
                        <div className="text-3xl font-bold text-primary">
                            67
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Presentations
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 text-center">
                        <div className="text-3xl font-bold text-primary">
                            67
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Total Slides
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 text-center">
                        <div className="text-3xl font-bold text-primary">
                            67
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Free Credits
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 text-center">
                        <div className="text-3xl font-bold text-primary">
                            67h
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Time Saved
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Projects */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Recent Projects</CardTitle>
                    <CardDescription>
                        Your recently created presentations
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recentProjects.map((project) => (
                            <div
                                key={project.id}
                                className="flex items-center gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                    <FileText className="h-5 w-5 text-primary" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-medium">
                                        {project.title}
                                    </h3>
                                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                        <span>{project.slides} slides</span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            {new Date(
                                                project.createdAt
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Badge
                                        variant="secondary"
                                        className="bg-accent/20 text-accent-foreground"
                                    >
                                        {project.status}
                                    </Badge>
                                    <Button size="sm" variant="ghost">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                    <Button size="sm" variant="ghost">
                                        <ExternalLink className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {recentProjects.length === 0 && (
                        <div className="py-12 text-center">
                            <FileText className="mx-auto h-12 w-12 text-muted-foreground/50" />
                            <h3 className="mt-4 font-medium">
                                No presentations yet
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Create your first presentation to get started
                            </p>
                            <Button className="mt-4" asChild>
                                <Link href="/generate">
                                    Create Presentation
                                </Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
