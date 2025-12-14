import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SignupForm } from "@/components/auth/signup-form"

export const metadata = {
    title: "Sign Up - Chitrolekha",
    description: "Create your Chitrolekha account",
}

export default function SignupPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex flex-1 items-center justify-center py-12">
                <SignupForm />
            </main>
            <Footer />
        </div>
    )
}
