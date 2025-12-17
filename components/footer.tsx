import Link from "next/link"
import Image from "next/image"

export function Footer() {
    return (
        <footer className="border-t border-border bg-muted/30">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
                                <Image
                                    src="/logo.png"
                                    alt="Chitrolekha Logo"
                                    width={128}
                                    height={128}
                                />
                            </div>
                            <span className="text-xl font-bold">
                                Chitrolekha
                            </span>
                        </Link>
                        <p className="mt-4 max-w-md text-sm text-muted-foreground">
                            Transform your ideas into stunning presentations
                            with AI. From text to thesis, we help you create
                            professional slides in seconds.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-sm font-semibold">Product</h3>
                        <ul className="mt-4 space-y-3">
                            <li>
                                <Link
                                    href="/pricing"
                                    className="text-sm text-muted-foreground hover:text-foreground"
                                >
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/generate"
                                    className="text-sm text-muted-foreground hover:text-foreground"
                                >
                                    Generate
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/features"
                                    className="text-sm text-muted-foreground hover:text-foreground"
                                >
                                    Features
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/students"
                                    className="text-sm text-muted-foreground hover:text-foreground"
                                >
                                    For Students
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold">Legal</h3>
                        <ul className="mt-4 space-y-3">
                            <li>
                                <Link
                                    href="/terms"
                                    className="text-sm text-muted-foreground hover:text-foreground"
                                >
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/privacy"
                                    className="text-sm text-muted-foreground hover:text-foreground"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-border pt-8">
                    <p className="text-center text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Chitrolekha. All
                        rights reserved
                    </p>
                </div>
            </div>
        </footer>
    )
}
