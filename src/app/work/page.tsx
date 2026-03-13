import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Work — Origin",
  description: "Case narratives from Origin — stories of creation.",
};

export default function WorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-charcoal md:text-6xl">
          Selected work.
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-warm-grey">
          Stories of creation — the ideas, the challenges, the moments where
          things took form.
        </p>
      </section>

      {/* Holding state */}
      <section className="bg-cream-dark">
        <div className="mx-auto max-w-2xl px-6 py-28 text-center md:py-36">
          <FadeIn>
            <p className="font-serif text-2xl leading-relaxed text-charcoal md:text-3xl">
              We are currently partnering with our first founders.
            </p>
            <p className="mt-8 text-lg leading-relaxed text-warm-grey">
              Their stories will be shared here — each one told through the lens
              of the idea, the challenge, the creation moment, and the outcome.
            </p>
            <p className="mt-4 text-base text-warm-grey-light">
              Check back soon.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What a case narrative looks like */}
      <section className="mx-auto max-w-2xl px-6 py-28 md:py-36">
        <FadeIn>
          <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
            How we tell the story
          </p>
          <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
            Every project is a narrative.
          </h2>
          <div className="mt-12 space-y-8">
            {[
              {
                label: "The Idea",
                text: "What the founder set out to build and why it mattered.",
              },
              {
                label: "The Challenge",
                text: "What stood between the idea and its expression in the world.",
              },
              {
                label: "The Creation Moment",
                text: "The point where clarity emerged and the brand began to take form.",
              },
              {
                label: "The Outcome",
                text: "What was created and how it changed the trajectory of the venture.",
              },
            ].map((item) => (
              <div key={item.label} className="border-t border-divider pt-6">
                <h3 className="font-serif text-lg text-charcoal">
                  {item.label}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-warm-grey">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>
    </>
  );
}
