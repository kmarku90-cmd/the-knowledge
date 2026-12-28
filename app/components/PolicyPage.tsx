import type {ReactNode} from "react";
import Breadcrumbs from "./Breadcrumbs";

/** Shared layout for numbered policy pages. */
export default function PolicyPage({
  breadcrumb,
  eyebrow,
  title,
  updated,
  sections,
}: {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  updated: string;
  sections: {heading: string; content: ReactNode}[];
}) {
  return (
    <main className="min-h-screen bg-white px-6 pt-4 pb-12 text-neutral-900 md:pt-5">
      <div className="mx-auto max-w-4xl">
        <Breadcrumbs current={breadcrumb} />

        <section className="mt-8">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            {eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            {title}
          </h1>

          <p className="mt-6 text-sm text-neutral-500">
            Përditësuar së fundmi: {updated}
          </p>

          <div className="mt-12 space-y-10 leading-relaxed text-neutral-700">
            {sections.map((section, index) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold text-neutral-900">
                  {index + 1}. {section.heading}
                </h2>
                <p className="mt-3">{section.content}</p>
              </section>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
