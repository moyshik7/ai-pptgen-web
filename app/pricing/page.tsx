import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PricingCards } from "@/components/pricing/pricing-cards"
import { OneNightStand } from "@/components/pricing/one-night-stand"
import { TokensSection } from "@/components/pricing/tokens-section"

export const metadata = {
    title: "Pricing - Chitrolekha",
    description: "Choose the perfect plan for your presentation needs",
}

export default function PricingPage() {
    return (
        <div className="flex min-h-screen flex-col ">
            <Navbar />
            <main className="flex-1">
                <section className="py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold sm:text-5xl">
                                Simple, Transparent Pricing
                            </h1>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Choose the plan that fits your needs. No hidden
                                fees.
                            </p>
                        </div>
                        <OneNightStand />
                        <PricingCards />
                        <TokensSection />
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
