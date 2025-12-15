import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LoginForm } from "@/components/auth/login-form"

export const metadata = {
    title: "Login - Chitrolekha",
    description: "Login to your Chitrolekha account",
}

export default function LoginPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[#757F9A] bg-linear-to-r from-[#D7DDE8] to-[#757F9A]">
            <Navbar />
            <main className="flex flex-1 items-center justify-center py-12">
                <LoginForm />
            </main>
            <Footer />
        </div>
    )
}
