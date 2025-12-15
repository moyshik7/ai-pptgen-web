import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { UpgradePage } from "@/components/upgrade/upgrade-page"

export const metadata = {
    title: "Upgrade | Chitrolekha",
    description: "Upgrade your Chitrolekha plan to unlock unlimited presentations and premium features.",
}

export default function Page() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1">
                <UpgradePage />
            </main>
            <Footer />
        </div>
    )
}
