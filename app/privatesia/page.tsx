
import Link from "next/link";

export default function Privacy() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-neutral-900">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm underline">
          ← Back to Home
        </Link>

        <section className="mt-20">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Legal Information
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight">
            Privacy Policy
          </h1>

          <p className="mt-6 text-sm text-neutral-500">
            Last updated: December 2026
          </p>

          <div className="mt-12 space-y-10 text-neutral-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                1. Introduction
              </h2>
              <p className="mt-3">
                Welcome to The Knowledge. We respect your privacy and
                are committed to protecting any personal information
                you may share when using this website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                2. Information We Collect
              </h2>
              <p className="mt-3">
                We may collect information you voluntarily provide,
                such as your name or email address when contacting us.
                Basic technical information may also be collected
                through website hosting and analytics services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                3. How We Use Information
              </h2>
              <p className="mt-3">
                Information may be used to respond to enquiries,
                maintain website functionality, improve our content
                and understand how visitors use the website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                4. Cookies
              </h2>
              <p className="mt-3">
                This website may use cookies or similar technologies
                to support essential functionality and, if enabled,
                understand website traffic. You can manage cookies
                through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                5. Third-Party Services
              </h2>
              <p className="mt-3">
                We may use third-party services for hosting, analytics
                or other website functions. These services may process
                information according to their own privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                6. Data Security
              </h2>
              <p className="mt-3">
                We take reasonable steps to protect information
                submitted through this website. However, no online
                transmission or storage system can be guaranteed
                completely secure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                7. Your Rights
              </h2>
              <p className="mt-3">
                Depending on applicable privacy laws, you may have
                rights to access, correct or request deletion of
                your personal information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                8. Contact
              </h2>
              <p className="mt-3">
                For questions about this Privacy Policy, contact us at:
              </p>
              <a
                href="mailto:hello@theknowledge.com"
                className="mt-2 inline-block underline"
              >
                hello@theknowledge.com
              </a>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
