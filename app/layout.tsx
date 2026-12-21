
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Knowledge | Ideas, Insights & Information",
  description:
    "Explore informative articles about technology, business, lifestyle and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900 antialiased">
        <header className="border-b border-neutral-200">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
            <Link href="/" className="text-xl font-bold tracking-tight">
              THE KNOWLEDGE
            </Link>

            <nav className="flex flex-wrap gap-6 text-sm text-neutral-600">
              <Link href="/" className="hover:text-black">Home</Link>
              <Link href="/blog" className="hover:text-black">Articles</Link>
              <Link href="/rreth-nesh" className="hover:text-black">About</Link>
              <Link href="/kontakt" className="hover:text-black">Contact</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="mt-20 border-t border-neutral-200">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10">
            <p className="text-sm text-neutral-500">
              © 2026 The Knowledge. All rights reserved.
            </p>

            <div className="flex gap-6 text-sm text-neutral-500">
              <Link href="/rreth-nesh" className="hover:text-black">About</Link>
              <Link href="/kontakt" className="hover:text-black">Contact</Link>
              <Link href="/privatesia" className="hover:text-black">Privacy Policy</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
