import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { StudentsPage } from "@/components/students/students-page"

export default function Students() {
    return (
        <div className="flex min-h-screen flex-col bg-[#2BC0E4] bg-linear-to-r from-[#EAECC6] to-[#2BC0E4]">
            <Navbar />
            <main className="flex-1">
                <StudentsPage />
            </main>
            <Footer />
        </div>
    )
}
