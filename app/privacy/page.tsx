import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
    title: "Terms of Service - Chitrolekha",
    description: "Terms of Service for Chitrolekha AI Presentation Generator",
}

export default function TermsPage() {
    return (<>
        <Navbar />
        <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 font-sans">
            
            <div className="max-w-4xl mx-auto  shadow-xl rounded-lg overflow-hidden">
                <div className="p-8 sm:p-12">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2 uppercase tracking-tight">
                            Terms of Service
                        </h1>
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                            Last updated December 13, 2025
                        </p>
                    </div>
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3">
                            1. Introduction
                        </h2>
                        <p className="mb-4">
                            Welcome to <strong>Chitrolekha</strong> (also known
                            as <strong>Chitrolekha PPTGENAI</strong>). We are
                            committed to protecting your personal information
                            and your right to privacy. This Privacy Policy
                            explains what information we collect, how we use it,
                            and your rights regarding that information when you
                            use our AI-based text-to-presentation service.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3">
                            2. Information We Collect
                        </h2>

                        <h3 className="text-xl font-medium mb-2">
                            2.1 Personal Information
                        </h3>
                        <p className="mb-2">
                            To facilitate account creation and login services,
                            we collect the following personal information from
                            third-party authentication providers:
                        </p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>
                                Email address (for unique user identification
                                and login).
                            </li>
                            <li>Username.</li>
                            <li>Full Name (if available).</li>
                        </ul>

                        <h3 className="text-xl font-medium mb-2">
                            2.2 Usage and Operational Data
                        </h3>
                        <p className="mb-2">
                            To provide our services and improve site
                            functionality, we collect:
                        </p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>
                                <strong>Input Data:</strong> The text scripts
                                you submit for generation.
                            </li>
                            <li>
                                <strong>Output Data:</strong> The generated
                                presentation slides.
                            </li>
                            <li>
                                <strong>Metadata:</strong> The timestamps of
                                when files were downloaded.
                            </li>
                            <li>
                                <strong>Technical Data:</strong> IP addresses
                                and crash logs to monitor site stability and
                                debug errors.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3">
                            3. How We Use Your Information
                        </h2>
                        <p className="mb-4">
                            We use the collected information for the following
                            purposes:
                        </p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>
                                To provide and maintain the text-to-PowerPoint
                                conversion service.
                            </li>
                            <li>To manage user accounts and authentication.</li>
                            <li>
                                To analyze crash logs and fix technical issues.
                            </li>
                            <li>
                                To improve the quality and accuracy of our AI
                                generation models.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3">
                            4. Cookies and Tracking Technologies
                        </h2>
                        <p className="mb-4">
                            We use cookies to ensure the basic functionality of
                            our website. These are "strictly necessary" cookies.
                        </p>
                        <p className="mb-4">
                            Additionally, we may use third-party services that
                            utilize their own cookies or tracking technologies.
                            We encourage you to review the privacy policies of
                            these third-party providers:
                        </p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>
                                <a
                                    href="https://policies.google.com/privacy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                >
                                    Google Analytics
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://vercel.com/legal/privacy-policy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                >
                                    Vercel
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.facebook.com/privacy/policy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                >
                                    Meta / Facebook
                                </a>
                            </li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3">
                            5. Data Retention
                        </h2>
                        <p className="mb-4">
                            We retain your personal information, email, and
                            username indefinitely to maintain your account
                            history and service continuity, unless a deletion
                            request is made.
                        </p>

                        <h3 className="text-xl font-medium mb-2">
                            5.1 Account Deletion Upon Death
                        </h3>
                        <p className="mb-4">
                            In the event of a user's passing, the account and
                            associated data will remain stored until a verified
                            request is received. Immediate family members or
                            authorized representatives may request account
                            deletion by submitting a valid death certificate or
                            other necessary legal documentation proving their
                            authority to act on the deceased user's behalf.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3">
                            6. Your Rights and Account Deletion
                        </h2>
                        <p className="mb-4">
                            You have the right to request the deletion of your
                            personal data at any time. To manually delete your
                            user data:
                        </p>
                        <div className="bg-gray-100 p-4 rounded-md">
                            <p>
                                Please send an email to:{" "}
                                <a
                                    href="mailto:t13152519@gmail.com"
                                    className="text-blue-600 font-bold"
                                >
                                    t13152519@gmail.com
                                </a>
                            </p>
                            <p className="mt-2 text-sm">
                                <strong>Note:</strong> The request must be sent
                                from the same email address registered with your
                                Chitrolekha account for verification purposes.
                            </p>
                        </div>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3">
                            7. Contact Us
                        </h2>
                        <p>
                            If you have any questions about this Privacy Policy,
                            please contact us at
                            <a
                                href="mailto:t13152519@gmail.com"
                                className="text-blue-600 ml-1"
                            >
                                t13152519@gmail.com
                            </a>
                            .
                        </p>
                    </section>
                </div>
            </div>
        </div>
        <Footer />
    </>)
}

// Helper component for consistent section styling
interface SectionProps {
    id: string
    title: string
    children: React.ReactNode
}

const Section = ({ id, title, children }: SectionProps) => (
    <section id={id} className="scroll-mt-10">
        <h2 className="text-xl font-bold text-gray-900 mb-4 uppercase pb-2 border-b border-gray-200">
            {title}
        </h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
            {children}
        </div>
    </section>
)
