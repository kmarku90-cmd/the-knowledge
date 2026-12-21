
import Link from "next/link";
import { notFound } from "next/navigation";

const articles = [
  {
    slug: "technology-changing-our-lives",
    category: "TECHNOLOGY",
    title: "How Technology Is Changing the Way We Live",
    date: "December 2026",
    read: "5 min read",
    description:
      "Discover the innovations and digital developments shaping our everyday world.",
    content: [
      {
        heading: "Technology in Everyday Life",
        text: "Technology has become an essential part of modern life. From communication and education to healthcare and entertainment, digital tools influence how we live, work and connect with others.",
      },
      {
        heading: "A World of Innovation",
        text: "Artificial intelligence, automation and connected devices are creating new possibilities. These innovations are changing industries and opening new ways to solve everyday problems.",
      },
      {
        heading: "Looking Ahead",
        text: "As technology continues to evolve, understanding its opportunities and challenges will become increasingly important. Staying curious and informed helps us adapt to a changing world.",
      },
    ],
  },
  {
    slug: "importance-of-continuous-learning",
    category: "LIFESTYLE",
    title: "The Importance of Continuous Learning",
    date: "December 2026",
    read: "4 min read",
    description:
      "Why curiosity, knowledge and lifelong learning remain essential in a changing world.",
    content: [
      {
        heading: "Learning Never Stops",
        text: "Learning is not limited to classrooms or formal education. Every experience offers an opportunity to discover something new and develop a deeper understanding of the world.",
      },
      {
        heading: "The Value of Curiosity",
        text: "Curiosity encourages us to ask questions, explore unfamiliar subjects and consider different perspectives. It helps us remain open to new ideas.",
      },
      {
        heading: "Building a Learning Habit",
        text: "Reading, researching, practising new skills and exchanging ideas are simple ways to make learning part of everyday life.",
      },
    ],
  },
  {
    slug: "understanding-the-digital-economy",
    category: "BUSINESS",
    title: "Understanding the Digital Economy",
    date: "December 2026",
    read: "6 min read",
    description:
      "Explore the opportunities, challenges and ideas transforming modern business.",
    content: [
      {
        heading: "What Is the Digital Economy?",
        text: "The digital economy describes economic activity supported by digital technologies, online platforms, data and connected services.",
      },
      {
        heading: "New Business Opportunities",
        text: "Digital platforms allow businesses to reach customers, offer services and develop new business models across geographical boundaries.",
      },
      {
        heading: "The Future of Business",
        text: "Digital transformation continues to influence how organisations operate. Adaptability, innovation and digital knowledge are becoming increasingly important.",
      },
    ],
  },
  {
    slug: "ideas-shaping-tomorrow",
    category: "SCIENCE",
    title: "The Ideas Shaping Tomorrow",
    date: "December 2026",
    read: "7 min read",
    description:
      "A look at scientific discoveries and emerging ideas that could shape our future.",
    content: [
      {
        heading: "The Power of Scientific Discovery",
        text: "Scientific research expands our understanding of the natural world and helps us develop solutions to complex challenges.",
      },
      {
        heading: "Innovation and Research",
        text: "Developments in energy, medicine, computing and environmental science are opening new possibilities for future generations.",
      },
      {
        heading: "Thinking About Tomorrow",
        text: "Science progresses through curiosity, evidence and collaboration. Understanding new discoveries helps us make more informed decisions about the future.",
      },
    ],
  },
];
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found | The Knowledge",
    };
  }

  return {
    title: `${article.title} | The Knowledge`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      siteName: "The Knowledge",
    },
  };
}


export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-16 md:pt-24">
        <Link
          href="/blog"
          className="text-sm text-neutral-500 underline underline-offset-4"
        >
          ← Back to Articles
        </Link>

        <header className="mt-16 border-b border-neutral-200 pb-10">
          <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500">
            {article.category}
          </p>

          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            {article.title}
          </h1>

          <p className="mt-8 text-sm text-neutral-400">
            {article.date} · {article.read}
          </p>

          <p className="mt-8 text-xl leading-relaxed text-neutral-600">
            {article.description}
          </p>
        </header>

        <div className="mt-12 space-y-12">
          {article.content.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold tracking-tight">
                {section.heading}
              </h2>

              <p className="mt-5 text-lg leading-8 text-neutral-600">
                {section.text}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-16 border-t border-neutral-200 pt-8">
          <Link
            href="/blog"
            className="text-sm font-medium underline underline-offset-4"
          >
            ← Explore more articles
          </Link>
        </div>
      </article>
    </main>
  );
}
