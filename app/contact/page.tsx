
import Link from "next/link";

export default function Contact() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-neutral-900">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm underline">
          ← Back to Home
        </Link>

        <section className="mt-24 max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Get in Touch
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight">
            Contact Us
          </h1>

          <p className="mt-8 text-xl leading-relaxed text-neutral-700">
            Have a question, suggestion or collaboration idea?
            We'd love to hear from you.
          </p>

          <div className="mt-12 border-t border-neutral-200 pt-8">
            <p className="text-sm text-neutral-500">Email</p>
            <a
              href="mailto:hello@theknowledge.com"
              className="mt-2 inline-block text-lg underline"
            >
              hello@theknowledge.com
            </a>
          </div>

          <div className="mt-10">
            <Link href="/blog" className="text-sm underline">
              Explore our articles →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
