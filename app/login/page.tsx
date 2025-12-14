import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LoginForm } from "@/components/auth/login-form"

export const metadata = {
    title: "Login - Chitrolekha",
    description: "Login to your Chitrolekha account",
}

export default function LoginPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex flex-1 items-center justify-center py-12">
                <LoginForm />
            </main>
            <Footer />
        </div>
    )
}
