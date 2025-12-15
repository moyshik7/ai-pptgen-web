import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SignupForm } from "@/components/auth/signup-form"

export const metadata = {
    title: "Sign Up - Chitrolekha",
    description: "Create your Chitrolekha account",
}

export default function SignupPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[#757F9A] bg-linear-to-r from-[#D7DDE8] to-[#757F9A]">
            <Navbar />
            <main className="flex flex-1 items-center justify-center py-12">
                <SignupForm />
            </main>
            <Footer />
        </div>
    )
}
