import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Terms of Service - Chitrolekha",
  description: "Terms of Service for Chitrolekha AI Presentation Generator",
}

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Terms of Service</h1>
          <p className="mt-4 text-muted-foreground">Last updated: December 13, 2025</p>

          <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
            <section className="mt-8">
              <h2 className="text-2xl font-semibold">1. Acceptance of Terms</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                By accessing or using Chitrolekha (&ldquo;the Service&rdquo;), you agree to be bound by these Terms of
                Service. If you do not agree to these terms, please do not use our Service. The Service is operated by
                Chitrolekha and is designed to help users create presentations using artificial intelligence technology.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">2. Description of Service</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Chitrolekha provides an AI-powered presentation generation service that transforms text, thesis
                documents, and other written content into professionally formatted PowerPoint presentations. Our service
                supports multiple export formats including Microsoft PowerPoint, Google Slides, and LibreOffice Impress.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">3. User Accounts</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To use certain features of the Service, you must create an account using Discord authentication. You are
                responsible for maintaining the confidentiality of your account and for all activities that occur under
                your account. You agree to notify us immediately of any unauthorized use of your account.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">4. User Content</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                You retain all rights to the content you submit to our Service. By using our Service, you grant us a
                limited license to process your content for the purpose of generating presentations. We do not claim
                ownership of your content and will not use it for any purpose other than providing the Service.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">5. Acceptable Use</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                You agree not to use the Service to: (a) upload content that is illegal, harmful, or violates any
                third-party rights; (b) attempt to gain unauthorized access to our systems; (c) interfere with the
                proper functioning of the Service; (d) use the Service for any commercial purpose without our express
                written consent.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">6. Payment Terms</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Certain features of the Service require payment. By subscribing to a paid plan, you agree to pay the
                applicable fees. All fees are non-refundable unless otherwise stated. We reserve the right to change our
                pricing at any time with reasonable notice to existing subscribers.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">7. Intellectual Property</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                The Service and its original content, features, and functionality are owned by Chitrolekha and are
                protected by international copyright, trademark, patent, trade secret, and other intellectual property
                laws. Our trademarks may not be used without our prior written consent.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">8. Disclaimer of Warranties</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                The Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without any warranties of any
                kind, either express or implied. We do not guarantee that the Service will be uninterrupted, secure, or
                error-free. We disclaim all warranties, including but not limited to implied warranties of
                merchantability and fitness for a particular purpose.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">9. Limitation of Liability</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To the maximum extent permitted by law, Chitrolekha shall not be liable for any indirect, incidental,
                special, consequential, or punitive damages resulting from your use of or inability to use the Service,
                including but not limited to loss of profits, data, or other intangible losses.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">10. Changes to Terms</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms at any time. We will notify users of any material changes by
                posting the new Terms on this page and updating the &ldquo;Last updated&rdquo; date. Your continued use
                of the Service after any changes constitutes acceptance of the new Terms.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-2xl font-semibold">11. Contact Information</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at support@chitrolekha.com. We
                will make every effort to respond to your inquiries within a reasonable timeframe.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
