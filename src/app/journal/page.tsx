import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Journal — Origin",
  description: "Essays and reflections on building ventures with meaning, clarity and beauty.",
};

const posts = [
  {
    slug: "why-ideas-need-form",
    title: "Why ideas need form",
    date: "2026-03-10",
    readingTime: "5 min read",
    excerpt:
      "An idea that cannot be expressed cannot travel. On the relationship between thinking clearly and building something real.",
  },
  {
    slug: "the-creation-moment",
    title: "The creation moment",
    date: "2026-03-03",
    readingTime: "4 min read",
    excerpt:
      "There is a point in every venture where the idea stops being abstract and starts becoming real. We call it the creation moment.",
  },
  {
    slug: "on-beauty-in-ventures",
    title: "On beauty in ventures",
    date: "2026-02-24",
    readingTime: "6 min read",
    excerpt:
      "Beauty is not decoration. In the context of a new venture, it is a signal of care, conviction and seriousness.",
  },
];

function formatDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function JournalPage() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-charcoal md:text-6xl">
          Journal.
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-warm-grey">
          Essays and reflections on building ventures with meaning, clarity and
          beauty.
        </p>
      </section>

      {/* Posts */}
      <section className="mx-auto max-w-2xl px-6 pb-28 md:pb-36">
        <div className="space-y-0">
          {posts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 100}>
              <article className="border-t border-divider py-10">
                <div className="flex items-center gap-4 text-sm text-warm-grey-light">
                  <time>{formatDate(post.date)}</time>
                  <span>&middot;</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl text-charcoal">
                  <Link
                    href={`/journal/${post.slug}`}
                    className="transition-opacity hover:opacity-60"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-warm-grey">
                  {post.excerpt}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
