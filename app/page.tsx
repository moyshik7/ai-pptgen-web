import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturesCarousel } from "@/components/home/features-carousel"
import { PlatformsSection } from "@/components/home/platforms-section"
import { ContentTypesSection } from "@/components/home/content-types-section"
import { DeepResearchSection } from "@/components/home/deep-research-section"

export default function HomePage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <HeroSection />
                <FeaturesCarousel />
                <ContentTypesSection />
                <PlatformsSection />
                <DeepResearchSection />
            </main>
            <Footer />
        </div>
    )
}
