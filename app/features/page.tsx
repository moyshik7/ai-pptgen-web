import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FeaturesPage } from "@/components/features/features-page"

export default function Features() {
    return (
        <div className="flex min-h-screen flex-col bg-[#2BC0E4] bg-linear-to-r from-[#EAECC6] to-[#2BC0E4]">
            <Navbar />
            <main className="flex-1">
                <FeaturesPage />
            </main>
            <Footer />
        </div>
    )
}
