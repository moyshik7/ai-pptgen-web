import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
    title: "Terms of Service - Chitrolekha",
    description: "Terms of Service for Chitrolekha AI Presentation Generator",
}

export default function TermsPage() {
    return (
        <>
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

                        {/* Agreement Section */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase border-b pb-2">
                                Agreement to Our Legal Terms
                            </h2>
                            <div className="space-y-4 text-justify leading-relaxed">
                                <p>
                                    We are <strong>Chitrolekkha</strong> ("
                                    <strong>Company</strong>," "
                                    <strong>we</strong>
                                    ," "<strong>us</strong>," "
                                    <strong>our</strong>
                                    "), a company registered in{" "}
                                    <strong>Bangladesh</strong> at{" "}
                                    <strong>
                                        14/A, Dhanmondi, Dhaka, Dhaka 1207
                                    </strong>
                                    .
                                </p>
                                <p>
                                    We operate the website{" "}
                                    <a
                                        href="https://chitrolekha.crackheads.dev"
                                        className="text-blue-600 hover:underline"
                                    >
                                        chitrolekha.crackheads.dev
                                    </a>{" "}
                                    (the "<strong>Site</strong>"), as well as
                                    any other related products and services that
                                    refer or link to these legal terms (the "
                                    <strong>Legal Terms</strong>")
                                    (collectively, the "
                                    <strong>Services</strong>").
                                </p>
                                <p className="italic text-gray-500 border-l-4 border-blue-500 pl-4 py-1 bg-gray-50">
                                    Chitrolekha uses AI to generate beautiful
                                    PowerPoint presentations from your text,
                                    thesis, and documents. Create professional
                                    slides in seconds, not hours.
                                </p>
                                <p>
                                    You can contact us by phone at{" "}
                                    <strong>+8801885596054</strong>, email at{" "}
                                    <a
                                        href="mailto:t13152519@gmail.com"
                                        className="text-blue-600 hover:underline"
                                    >
                                        t13152519@gmail.com
                                    </a>
                                    , or by mail to{" "}
                                    <strong>
                                        14/A, Dhanmondi, Dhaka 1207, Bangladesh
                                    </strong>
                                    .
                                </p>
                                <p>
                                    These Legal Terms constitute a legally
                                    binding agreement made between you, whether
                                    personally or on behalf of an entity ("
                                    <strong>you</strong>
                                    "), and Chitrolekkha, concerning your access
                                    to and use of the Services. You agree that
                                    by accessing the Services, you have read,
                                    understood, and agreed to be bound by all of
                                    these Legal Terms.{" "}
                                    <span className="font-bold text-gray-800">
                                        IF YOU DO NOT AGREE WITH ALL OF THESE
                                        LEGAL TERMS, THEN YOU ARE EXPRESSLY
                                        PROHIBITED FROM USING THE SERVICES AND
                                        YOU MUST DISCONTINUE USE IMMEDIATELY.
                                    </span>
                                </p>
                                <p>
                                    Supplemental terms and conditions or
                                    documents that may be posted on the Services
                                    from time to time are hereby expressly
                                    incorporated herein by reference. We reserve
                                    the right, in our sole discretion, to make
                                    changes or modifications to these Legal
                                    Terms from time to time. We will alert you
                                    about any changes by updating the "Last
                                    updated" date of these Legal Terms, and you
                                    waive any right to receive specific notice
                                    of each such change. It is your
                                    responsibility to periodically review these
                                    Legal Terms to stay informed of updates.
                                </p>
                                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md text-sm">
                                    The Services are intended for users who are
                                    at least 13 years of age. All users who are
                                    minors in the jurisdiction in which they
                                    reside (generally under the age of 18) must
                                    have the permission of, and be directly
                                    supervised by, their parent or guardian to
                                    use the Services. If you are a minor, you
                                    must have your parent or guardian read and
                                    agree to these Legal Terms prior to you
                                    using the Services.
                                </div>
                            </div>
                        </section>

                        {/* Table of Contents */}
                        <section className="mb-12 bg-gray-100 p-6 rounded-lg">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 uppercase">
                                Table of Contents
                            </h2>
                            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                                {[
                                    "1. Our Services",
                                    "2. Intellectual Property Rights",
                                    "3. User Representations",
                                    "4. User Registration",
                                    "5. Purchases and Payment",
                                    "6. Subscriptions",
                                    "7. Prohibited Activities",
                                    "8. User Generated Contributions",
                                    "9. Contribution License",
                                    "10. Social Media",
                                    "11. Services Management",
                                    "12. Privacy Policy",
                                    "13. Copyright Infringements",
                                    "14. Term and Termination",
                                    "15. Modifications and Interruptions",
                                    "16. Governing Law",
                                    "17. Dispute Resolution",
                                    "18. Corrections",
                                    "19. Disclaimer",
                                    "20. Limitations of Liability",
                                    "21. Indemnification",
                                    "22. User Data",
                                    "23. Electronic Communications",
                                    "24. California Users and Residents",
                                    "25. Miscellaneous",
                                    "26. Contact Us",
                                ].map((item, index) => (
                                    <a
                                        key={index}
                                        href={`#section-${index + 1}`}
                                        className="text-pink-600 underline hover:decoration-wavy decoration-wavy"
                                    >
                                        {item}
                                    </a>
                                ))}
                            </nav>
                        </section>

                        {/* Main Content Sections */}
                        <div className="space-y-12">
                            <Section id="section-1" title="1. Our Services">
                                <p>
                                    The information provided when using the
                                    Services is not intended for distribution to
                                    or use by any person or entity in any
                                    jurisdiction or country where such
                                    distribution or use would be contrary to law
                                    or regulation or which would subject us to
                                    any registration requirement within such
                                    jurisdiction or country. Accordingly, those
                                    persons who choose to access the Services
                                    from other locations do so on their own
                                    initiative and are solely responsible for
                                    compliance with local laws, if and to the
                                    extent local laws are applicable.
                                </p>
                                <p>
                                    The Services are not tailored to comply with
                                    industry-specific regulations (HIPAA, FISMA,
                                    etc.), so if your interactions would be
                                    subjected to such laws, you may not use the
                                    Services. You may not use the Services in a
                                    way that would violate the
                                    Gramm-Leach-Bliley Act (GLBA).
                                </p>
                            </Section>

                            <Section
                                id="section-2"
                                title="2. Intellectual Property Rights"
                            >
                                <h3 className="font-bold text-lg text-gray-800 mb-2">
                                    Our intellectual property
                                </h3>
                                <p>
                                    We are the owner or the licensee of all
                                    intellectual property rights in our
                                    Services, including all source code,
                                    databases, functionality, software, website
                                    designs, audio, video, text, photographs,
                                    and graphics in the Services (collectively,
                                    the "Content"), as well as the trademarks,
                                    service marks, and logos contained therein
                                    (the "Marks").
                                </p>
                                <p>
                                    Our Content and Marks are protected by
                                    copyright and trademark laws (and various
                                    other intellectual property rights and
                                    unfair competition laws) and treaties in the
                                    United States and around the world. The
                                    Content and Marks are provided in or through
                                    the Services "AS IS" for your personal,
                                    non-commercial use or internal business
                                    purpose only.
                                </p>

                                <h3 className="font-bold text-lg text-gray-800 mt-6 mb-2">
                                    Your use of our Services
                                </h3>
                                <p>
                                    Subject to your compliance with these Legal
                                    Terms, we grant you a non-exclusive,
                                    non-transferable, revocable license to:
                                </p>
                                <ul className="list-disc pl-6 space-y-1 mt-2 mb-4">
                                    <li>access the Services; and</li>
                                    <li>
                                        download or print a copy of any portion
                                        of the Content to which you have
                                        properly gained access,
                                    </li>
                                </ul>
                                <p>
                                    solely for your personal, non-commercial use
                                    or internal business purpose. Except as set
                                    out in this section or elsewhere in our
                                    Legal Terms, no part of the Services and no
                                    Content or Marks may be copied, reproduced,
                                    aggregated, republished, uploaded, posted,
                                    publicly displayed, encoded, translated,
                                    transmitted, distributed, sold, licensed, or
                                    otherwise exploited for any commercial
                                    purpose whatsoever, without our express
                                    prior written permission.
                                </p>
                            </Section>

                            <Section
                                id="section-3"
                                title="3. User Representations"
                            >
                                <p>
                                    By using the Services, you represent and
                                    warrant that:
                                </p>
                                <ul className="list-decimal pl-6 space-y-2 mt-2">
                                    <li>
                                        All registration information you submit
                                        will be true, accurate, current, and
                                        complete;
                                    </li>
                                    <li>
                                        You will maintain the accuracy of such
                                        information and promptly update such
                                        registration information as necessary;
                                    </li>
                                    <li>
                                        You have the legal capacity and you
                                        agree to comply with these Legal Terms;
                                    </li>
                                    <li>You are not under the age of 13;</li>
                                    <li>
                                        You are not a minor in the jurisdiction
                                        in which you reside, or if a minor, you
                                        have received parental permission to use
                                        the Services;
                                    </li>
                                    <li>
                                        You will not access the Services through
                                        automated or non-human means, whether
                                        through a bot, script or otherwise;
                                    </li>
                                    <li>
                                        You will not use the Services for any
                                        illegal or unauthorized purpose;
                                    </li>
                                    <li>
                                        Your use of the Services will not
                                        violate any applicable law or
                                        regulation.
                                    </li>
                                </ul>
                                <p className="mt-4">
                                    If you provide any information that is
                                    untrue, inaccurate, not current, or
                                    incomplete, we have the right to suspend or
                                    terminate your account and refuse any and
                                    all current or future use of the Services.
                                </p>
                            </Section>

                            <Section
                                id="section-4"
                                title="4. User Registration"
                            >
                                <p>
                                    You may be required to register to use the
                                    Services. You agree to keep your password
                                    confidential and will be responsible for all
                                    use of your account and password. We reserve
                                    the right to remove, reclaim, or change a
                                    username you select if we determine, in our
                                    sole discretion, that such username is
                                    inappropriate, obscene, or otherwise
                                    objectionable.
                                </p>
                            </Section>

                            <Section
                                id="section-5"
                                title="5. Purchases and Payment"
                            >
                                <p>We accept the following forms of payment:</p>
                                <ul className="list-disc pl-6 space-y-1 mt-2 mb-4 font-medium text-gray-800">
                                    <li>Bkash</li>
                                    <li>Nagad</li>
                                    <li>Card</li>
                                </ul>
                                <p>
                                    You agree to provide current, complete, and
                                    accurate purchase and account information
                                    for all purchases made via the Services. You
                                    further agree to promptly update account and
                                    payment information, including email
                                    address, payment method, and payment card
                                    expiration date, so that we can complete
                                    your transactions and contact you as needed.
                                    Sales tax will be added to the price of
                                    purchases as deemed required by us. We may
                                    change prices at any time. All payments
                                    shall be in <strong>BDT</strong>.
                                </p>
                                <p className="mt-4">
                                    You agree to pay all charges at the prices
                                    then in effect for your purchases and any
                                    applicable shipping fees, and you authorize
                                    us to charge your chosen payment provider
                                    for any such amounts upon placing your
                                    order.
                                </p>
                            </Section>

                            <Section id="section-6" title="6. Subscriptions">
                                <h3 className="font-bold text-gray-800 mb-2">
                                    Billing and Renewal
                                </h3>
                                <p>
                                    Your subscription will continue and
                                    automatically renew unless canceled. You
                                    consent to our charging your payment method
                                    on a recurring basis without requiring your
                                    prior approval for each recurring charge,
                                    until such time as you cancel the applicable
                                    order.
                                </p>

                                <h3 className="font-bold text-gray-800 mt-4 mb-2">
                                    Free Trial
                                </h3>
                                <p>
                                    We offer a{" "}
                                    <strong>420-day free trial</strong> to new
                                    users who register with the Services. The
                                    account will not be charged and the
                                    subscription will be suspended until
                                    upgraded to a paid version at the end of the
                                    free trial.
                                </p>

                                <h3 className="font-bold text-gray-800 mt-4 mb-2">
                                    Cancellation
                                </h3>
                                <p>
                                    You can cancel your subscription at any time
                                    by contacting us using the contact
                                    information provided below. Your
                                    cancellation will take effect at the end of
                                    the current paid term.
                                </p>
                            </Section>

                            <Section
                                id="section-7"
                                title="7. Prohibited Activities"
                            >
                                <p>
                                    You may not access or use the Services for
                                    any purpose other than that for which we
                                    make the Services available. The Services
                                    may not be used in connection with any
                                    commercial endeavors except those that are
                                    specifically endorsed or approved by us.
                                </p>
                                <p className="mt-2">
                                    As a user of the Services, you agree not to:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 mt-2">
                                    <li>
                                        Systematically retrieve data or other
                                        content from the Services to create or
                                        compile, directly or indirectly, a
                                        collection, compilation, database, or
                                        directory without written permission
                                        from us.
                                    </li>
                                    <li>
                                        Trick, defraud, or mislead us and other
                                        users, especially in any attempt to
                                        learn sensitive account information such
                                        as user passwords.
                                    </li>
                                    <li>
                                        Circumvent, disable, or otherwise
                                        interfere with security-related features
                                        of the Services.
                                    </li>
                                    <li>
                                        Disparage, tarnish, or otherwise harm,
                                        in our opinion, us and/or the Services.
                                    </li>
                                    <li>
                                        Use any information obtained from the
                                        Services in order to harass, abuse, or
                                        harm another person.
                                    </li>
                                    <li>
                                        Make improper use of our support
                                        services or submit false reports of
                                        abuse or misconduct.
                                    </li>
                                    <li>
                                        Use the Services in a manner
                                        inconsistent with any applicable laws or
                                        regulations.
                                    </li>
                                    <li>
                                        Engage in unauthorized framing of or
                                        linking to the Services.
                                    </li>
                                    <li>
                                        Upload or transmit (or attempt to upload
                                        or to transmit) viruses, Trojan horses,
                                        or other material, including excessive
                                        use of capital letters and spamming.
                                    </li>
                                    <li>
                                        Engage in any automated use of the
                                        system, such as using scripts to send
                                        comments or messages, or using any data
                                        mining, robots, or similar data
                                        gathering and extraction tools.
                                    </li>
                                    <li>
                                        Delete the copyright or other
                                        proprietary rights notice from any
                                        Content.
                                    </li>
                                    <li>
                                        Attempt to impersonate another user or
                                        person or use the username of another
                                        user.
                                    </li>
                                    <li>
                                        Upload or transmit (or attempt to upload
                                        or to transmit) any material that acts
                                        as a passive or active information
                                        collection or transmission mechanism
                                        (e.g., spyware, pcms).
                                    </li>
                                    <li>
                                        Interfere with, disrupt, or create an
                                        undue burden on the Services or the
                                        networks or services connected to the
                                        Services.
                                    </li>
                                    <li>
                                        Harass, annoy, intimidate, or threaten
                                        any of our employees or agents engaged
                                        in providing any portion of the Services
                                        to you.
                                    </li>
                                    <li>
                                        Attempt to bypass any measures of the
                                        Services designed to prevent or restrict
                                        access to the Services.
                                    </li>
                                    <li>
                                        Copy or adapt the Services' software,
                                        including but not limited to Flash, PHP,
                                        HTML, JavaScript, or other code.
                                    </li>
                                    <li>
                                        Decipher, decompile, disassemble, or
                                        reverse engineer any of the software
                                        comprising or in any way making up a
                                        part of the Services.
                                    </li>
                                    <li>
                                        Use a buying agent or purchasing agent
                                        to make purchases on the Services.
                                    </li>
                                    <li>
                                        Make any unauthorized use of the
                                        Services, including collecting
                                        usernames/emails for unsolicited email
                                        or creating user accounts by automated
                                        means.
                                    </li>
                                    <li>
                                        Use the Services as part of any effort
                                        to compete with us or otherwise use the
                                        Services and/or the Content for any
                                        revenue-generating endeavor or
                                        commercial enterprise.
                                    </li>
                                    <li>
                                        Sell or otherwise transfer your profile.
                                    </li>
                                </ul>
                            </Section>

                            <Section
                                id="section-8"
                                title="8. User Generated Contributions"
                            >
                                <p>
                                    The Services may invite you to chat,
                                    contribute to, or participate in blogs,
                                    message boards, and other functionality, and
                                    may provide you with the opportunity to
                                    create, submit, post, display, transmit,
                                    perform, publish, distribute, or broadcast
                                    content and materials to us or on the
                                    Services (collectively, "Contributions").
                                    Contributions may be viewable by other users
                                    of the Services and through third-party
                                    websites.
                                </p>
                                <p className="mt-2">
                                    When you create or make available any
                                    Contributions, you thereby represent and
                                    warrant that:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 mt-2">
                                    <li>
                                        Your Contributions do not infringe the
                                        proprietary rights of any third party.
                                    </li>
                                    <li>
                                        You are the creator and owner of or have
                                        the necessary licenses to use your
                                        Contributions.
                                    </li>
                                    <li>
                                        You have the written consent, release,
                                        and/or permission of each identifiable
                                        individual person in your Contributions.
                                    </li>
                                    <li>
                                        Your Contributions are not false,
                                        inaccurate, or misleading.
                                    </li>
                                    <li>
                                        Your Contributions are not unsolicited
                                        or unauthorized advertising, promotional
                                        materials, pyramid schemes, chain
                                        letters, spam, mass mailings, or other
                                        forms of solicitation.
                                    </li>
                                    <li>
                                        Your Contributions are not obscene,
                                        lewd, lascivious, filthy, violent,
                                        harassing, libelous, slanderous, or
                                        otherwise objectionable.
                                    </li>
                                    <li>
                                        Your Contributions do not ridicule,
                                        mock, disparage, intimidate, or abuse
                                        anyone.
                                    </li>
                                    <li>
                                        Your Contributions do not violate any
                                        applicable law, regulation, or rule.
                                    </li>
                                    <li>
                                        Your Contributions do not violate the
                                        privacy or publicity rights of any third
                                        party.
                                    </li>
                                    <li>
                                        Your Contributions do not include any
                                        offensive comments that are connected to
                                        race, national origin, gender, sexual
                                        preference, or physical handicap.
                                    </li>
                                </ul>
                            </Section>

                            <Section
                                id="section-9"
                                title="9. Contribution License"
                            >
                                <p>
                                    By posting your Contributions to any part of
                                    the Services or making Contributions
                                    accessible to the Services by linking your
                                    account from the Services to any of your
                                    social networking accounts, you
                                    automatically grant, and you represent and
                                    warrant that you have the right to grant, to
                                    us an unrestricted, unlimited, irrevocable,
                                    perpetual, non-exclusive, transferable,
                                    royalty-free, fully-paid, worldwide right,
                                    and license to host, use, copy, reproduce,
                                    disclose, sell, resell, publish, broadcast,
                                    retitle, archive, store, cache, publicly
                                    perform, publicly display, reformat,
                                    translate, transmit, excerpt (in whole or in
                                    part), and distribute such Contributions.
                                </p>
                                <p className="mt-2">
                                    We do not assert any ownership over your
                                    Contributions. You retain full ownership of
                                    all of your Contributions and any
                                    intellectual property rights or other
                                    proprietary rights associated with your
                                    Contributions.
                                </p>
                            </Section>

                            <Section id="section-10" title="10. Social Media">
                                <p>
                                    As part of the functionality of the
                                    Services, you may link your account with
                                    online accounts you have with third-party
                                    service providers (each such account, a
                                    "Third-Party Account"). By granting us
                                    access to any Third-Party Accounts, you
                                    understand that (1) we may access, make
                                    available, and store (if applicable) any
                                    content that you have provided to and stored
                                    in your Third-Party Account (the "Social
                                    Network Content") and (2) we may submit to
                                    and receive from your Third-Party Account
                                    additional information to the extent you are
                                    notified when you link your account.
                                </p>
                            </Section>

                            <Section
                                id="section-11"
                                title="11. Services Management"
                            >
                                <p>
                                    We reserve the right, but not the
                                    obligation, to: (1) monitor the Services for
                                    violations of these Legal Terms; (2) take
                                    appropriate legal action against anyone who,
                                    in our sole discretion, violates the law or
                                    these Legal Terms; (3) in our sole
                                    discretion and without limitation, refuse,
                                    restrict access to, limit the availability
                                    of, or disable any of your Contributions;
                                    (4) remove from the Services or otherwise
                                    disable all files and content that are
                                    excessive in size or are in any way
                                    burdensome to our systems; and (5) otherwise
                                    manage the Services in a manner designed to
                                    protect our rights and property and to
                                    facilitate the proper functioning of the
                                    Services.
                                </p>
                            </Section>

                            <Section id="section-12" title="12. Privacy Policy">
                                <p>
                                    We care about data privacy and security. By
                                    using the Services, you agree to be bound by
                                    our Privacy Policy posted on the Services,
                                    which is incorporated into these Legal
                                    Terms. Please be advised the Services are
                                    hosted in{" "}
                                    <strong>
                                        Bangladesh and United States
                                    </strong>
                                    . If you access the Services from any other
                                    region of the world with laws or other
                                    requirements governing personal data
                                    collection, use, or disclosure that differ
                                    from applicable laws in Bangladesh and
                                    United States, then through your continued
                                    use of the Services, you are transferring
                                    your data to Bangladesh and United States,
                                    and you expressly consent to have your data
                                    transferred to and processed in Bangladesh
                                    and United States.
                                </p>
                            </Section>

                            <Section
                                id="section-13"
                                title="13. Copyright Infringements"
                            >
                                <p>
                                    We respect the intellectual property rights
                                    of others. If you believe that any material
                                    available on or through the Services
                                    infringes upon any copyright you own or
                                    control, please immediately notify us using
                                    the contact information provided below (a
                                    "Notification").
                                </p>
                            </Section>

                            <Section
                                id="section-14"
                                title="14. Term and Termination"
                            >
                                <p>
                                    These Legal Terms shall remain in full force
                                    and effect while you use the Services.
                                    WITHOUT LIMITING ANY OTHER PROVISION OF
                                    THESE LEGAL TERMS, WE RESERVE THE RIGHT TO,
                                    IN OUR SOLE DISCRETION AND WITHOUT NOTICE OR
                                    LIABILITY, DENY ACCESS TO AND USE OF THE
                                    SERVICES (INCLUDING BLOCKING CERTAIN IP
                                    ADDRESSES), TO ANY PERSON FOR ANY REASON OR
                                    FOR NO REASON.
                                </p>
                            </Section>

                            <Section
                                id="section-15"
                                title="15. Modifications and Interruptions"
                            >
                                <p>
                                    We reserve the right to change, modify, or
                                    remove the contents of the Services at any
                                    time or for any reason at our sole
                                    discretion without notice. We cannot
                                    guarantee the Services will be available at
                                    all times. We may experience hardware,
                                    software, or other problems or need to
                                    perform maintenance related to the Services,
                                    resulting in interruptions, delays, or
                                    errors.
                                </p>
                            </Section>

                            <Section id="section-16" title="16. Governing Law">
                                <p>
                                    These Legal Terms shall be governed by and
                                    defined following the laws of{" "}
                                    <strong>Bangladesh</strong>. Chitrolekkha
                                    and yourself irrevocably consent that the
                                    courts of <strong>Bangladesh</strong> shall
                                    have exclusive jurisdiction to resolve any
                                    dispute which may arise in connection with
                                    these Legal Terms.
                                </p>
                            </Section>

                            <Section
                                id="section-17"
                                title="17. Dispute Resolution"
                            >
                                <h3 className="font-bold text-gray-800 mb-2">
                                    Informal Negotiations
                                </h3>
                                <p>
                                    To expedite resolution and control the cost
                                    of any dispute, the Parties agree to first
                                    attempt to negotiate any Dispute informally
                                    for at least <strong>sixty (60)</strong>{" "}
                                    days before initiating arbitration.
                                </p>

                                <h3 className="font-bold text-gray-800 mt-4 mb-2">
                                    Binding Arbitration
                                </h3>
                                <p>
                                    Any dispute arising out of or in connection
                                    with these Legal Terms shall be referred to
                                    and finally resolved by the International
                                    Commercial Arbitration Court under the
                                    European Arbitration Chamber. The number of
                                    arbitrators shall be{" "}
                                    <strong>three (3)</strong>. The seat, or
                                    legal place, of arbitration shall be{" "}
                                    <strong>Dhaka, Bangladesh</strong>. The
                                    language of the proceedings shall be{" "}
                                    <strong>Bangla</strong>. The governing law
                                    of these Legal Terms shall be substantive
                                    law of <strong>Bangladesh</strong>.
                                </p>
                            </Section>

                            <Section id="section-18" title="18. Corrections">
                                <p>
                                    There may be information on the Services
                                    that contains typographical errors,
                                    inaccuracies, or omissions, including
                                    descriptions, pricing, availability, and
                                    various other information. We reserve the
                                    right to correct any errors, inaccuracies,
                                    or omissions and to change or update the
                                    information on the Services at any time,
                                    without prior notice.
                                </p>
                            </Section>

                            <Section id="section-19" title="19. Disclaimer">
                                <div className="bg-gray-50 p-4 border-l-4 border-gray-300 italic text-sm text-gray-700">
                                    THE SERVICES ARE PROVIDED ON AN AS-IS AND
                                    AS-AVAILABLE BASIS. YOU AGREE THAT YOUR USE
                                    OF THE SERVICES WILL BE AT YOUR SOLE RISK.
                                    TO THE FULLEST EXTENT PERMITTED BY LAW, WE
                                    DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED,
                                    IN CONNECTION WITH THE SERVICES AND YOUR USE
                                    THEREOF.
                                </div>
                            </Section>

                            <Section
                                id="section-20"
                                title="20. Limitations of Liability"
                            >
                                <div className="bg-gray-50 p-4 border-l-4 border-gray-300 italic text-sm text-gray-700">
                                    IN NO EVENT WILL WE OR OUR DIRECTORS,
                                    EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY
                                    THIRD PARTY FOR ANY DIRECT, INDIRECT,
                                    CONSEQUENTIAL, EXEMPLARY, INCIDENTAL,
                                    SPECIAL, OR PUNITIVE DAMAGES.
                                    NOTWITHSTANDING ANYTHING TO THE CONTRARY
                                    CONTAINED HEREIN, OUR LIABILITY TO YOU FOR
                                    ANY CAUSE WHATSOEVER WILL AT ALL TIMES BE
                                    LIMITED TO THE AMOUNT PAID, IF ANY, BY YOU
                                    TO US DURING THE TWO (2) MONTH PERIOD PRIOR
                                    TO ANY CAUSE OF ACTION ARISING.
                                </div>
                            </Section>

                            <Section
                                id="section-21"
                                title="21. Indemnification"
                            >
                                <p>
                                    You agree to defend, indemnify, and hold us
                                    harmless, including our subsidiaries,
                                    affiliates, and all of our respective
                                    officers, agents, partners, and employees,
                                    from and against any loss, damage,
                                    liability, claim, or demand, including
                                    reasonable attorneys’ fees and expenses,
                                    made by any third party due to or arising
                                    out of: (1) your Contributions; (2) use of
                                    the Services; (3) breach of these Legal
                                    Terms; (4) any breach of your
                                    representations and warranties set forth in
                                    these Legal Terms; (5) your violation of the
                                    rights of a third party; or (6) any overt
                                    harmful act toward any other user of the
                                    Services with whom you connected via the
                                    Services.
                                </p>
                            </Section>

                            <Section id="section-22" title="22. User Data">
                                <p>
                                    We will maintain certain data that you
                                    transmit to the Services for the purpose of
                                    managing the performance of the Services, as
                                    well as data relating to your use of the
                                    Services. You agree that we shall have no
                                    liability to you for any loss or corruption
                                    of any such data, and you hereby waive any
                                    right of action against us arising from any
                                    such loss or corruption of such data.
                                </p>
                            </Section>

                            <Section
                                id="section-23"
                                title="23. Electronic Communications, Transactions, and Signatures"
                            >
                                <p>
                                    Visiting the Services, sending us emails,
                                    and completing online forms constitute
                                    electronic communications. You consent to
                                    receive electronic communications, and you
                                    agree that all agreements, notices,
                                    disclosures, and other communications we
                                    provide to you electronically satisfy any
                                    legal requirement that such communication be
                                    in writing.
                                </p>
                            </Section>

                            <Section
                                id="section-24"
                                title="24. California Users and Residents"
                            >
                                <p>
                                    If any complaint with us is not
                                    satisfactorily resolved, you can contact the
                                    Complaint Assistance Unit of the Division of
                                    Consumer Services of the California
                                    Department of Consumer Affairs in writing at
                                    1625 North Market Blvd., Suite N 112,
                                    Sacramento, California 95834 or by telephone
                                    at (800) 952-5210 or (916) 445-1254.
                                </p>
                            </Section>

                            <Section id="section-25" title="25. Miscellaneous">
                                <p>
                                    These Legal Terms and any policies or
                                    operating rules posted by us on the Services
                                    or in respect to the Services constitute the
                                    entire agreement and understanding between
                                    you and us. Our failure to exercise or
                                    enforce any right or provision of these
                                    Legal Terms shall not operate as a waiver of
                                    such right or provision. These Legal Terms
                                    operate to the fullest extent permissible by
                                    law.
                                </p>
                            </Section>

                            <Section id="section-26" title="26. Contact Us">
                                <p>
                                    In order to resolve a complaint regarding
                                    the Services or to receive further
                                    information regarding use of the Services,
                                    please contact us at:
                                </p>
                                <div className="mt-4 p-6 bg-blue-50 rounded-lg border border-blue-100">
                                    <p className="font-bold text-xl text-gray-900">
                                        Chitrolekkha
                                    </p>
                                    <p className="mt-2 text-gray-700">
                                        14/A, Dhanmondi
                                    </p>
                                    <p className="text-gray-700">
                                        Dhaka, Dhaka 1207
                                    </p>
                                    <p className="text-gray-700 mb-4">
                                        Bangladesh
                                    </p>

                                    <p className="text-gray-700">
                                        <span className="font-semibold">
                                            Phone:
                                        </span>{" "}
                                        +8801885596054
                                    </p>
                                    <p className="text-gray-700">
                                        <span className="font-semibold">
                                            Email:
                                        </span>{" "}
                                        <a
                                            href="mailto:t13152519@gmail.com"
                                            className="text-blue-600 hover:underline"
                                        >
                                            t13152519@gmail.com
                                        </a>
                                    </p>
                                </div>
                            </Section>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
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
