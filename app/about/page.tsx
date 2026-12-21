
import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-neutral-900">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm underline">
          ← Back to Home
        </Link>

        <section className="mt-24 max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Who We Are
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight">
            About Us
          </h1>

          <p className="mt-8 text-xl leading-relaxed text-neutral-700">
            Welcome to The Knowledge, a place dedicated to sharing
            information, ideas and perspectives.
          </p>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Our goal is to make knowledge accessible through
            informative articles covering technology, business,
            lifestyle, science and other topics that shape our world.
          </p>

          <p className="mt-6 leading-relaxed text-neutral-600">
            We believe that learning is a continuous journey and
            that curiosity is the starting point of every new idea.
          </p>

          <div className="mt-12">
            <Link
              href="/blog"
              className="border-b border-neutral-900 pb-1 text-sm font-medium"
            >
              Explore our articles →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
