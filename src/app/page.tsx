import FadeIn from "@/components/FadeIn";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[90vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-5xl leading-tight tracking-tight text-charcoal md:text-7xl lg:text-8xl">
          Ideas into reality.
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-warm-grey md:text-xl">
          Origin is a creation studio for thoughtful founders. Through strategy,
          story and design, we help ideas take form in the world.
        </p>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <hr className="border-divider" />
      </div>

      {/* The Insight */}
      <section className="mx-auto max-w-2xl px-6 py-28 md:py-36">
        <FadeIn>
          <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
            The Insight
          </p>
          <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
            Every venture begins with an idea.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-warm-grey">
            But ideas in their early stages are fragile. They exist clearly in
            the mind of the founder but remain invisible to everyone else. When
            an idea cannot be expressed clearly, it cannot travel. Investors
            cannot see what the founder sees. Customers cannot believe in what
            they cannot recognise.
          </p>
        </FadeIn>
      </section>

      {/* The Creation Moment */}
      <section className="bg-cream-dark">
        <div className="mx-auto max-w-2xl px-6 py-28 md:py-36">
          <FadeIn>
            <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
              The Creation Moment
            </p>
            <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
              The creation moment is the point where an idea begins to take form
              in the world.
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-warm-grey">
              The thinking becomes clear. The story makes sense. The brand begins
              to emerge. Origin exists for this moment.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-3xl px-6 py-28 md:py-36">
        <FadeIn>
          <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
            Philosophy
          </p>
          <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
            We believe the strongest ventures combine three essential elements.
          </h2>
        </FadeIn>
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          <FadeIn delay={0}>
            <h3 className="font-serif text-xl text-charcoal">Meaning</h3>
            <p className="mt-3 text-base leading-relaxed text-warm-grey">
              A venture built around an idea that matters.
            </p>
          </FadeIn>
          <FadeIn delay={150}>
            <h3 className="font-serif text-xl text-charcoal">Clarity</h3>
            <p className="mt-3 text-base leading-relaxed text-warm-grey">
              An idea expressed so it can be understood.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <h3 className="font-serif text-xl text-charcoal">Beauty</h3>
            <p className="mt-3 text-base leading-relaxed text-warm-grey">
              Design that brings the idea to life.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <hr className="border-divider" />
      </div>

      {/* How We Work */}
      <section className="mx-auto max-w-3xl px-6 py-28 md:py-36">
        <FadeIn>
          <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
            How We Work
          </p>
          <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
            Four phases. One creation.
          </h2>
        </FadeIn>
        <div className="mt-16 space-y-12">
          {[
            {
              title: "Origin Session",
              description: "Clarify the thinking behind the venture.",
            },
            {
              title: "Origin Brand",
              description: "Develop the identity and creative direction.",
            },
            {
              title: "Origin Expression",
              description:
                "Design the artefacts that carry the brand into the world.",
            },
            {
              title: "Origin Partnership",
              description: "Evolve the brand as the venture grows.",
            },
          ].map((phase, i) => (
            <FadeIn key={phase.title} delay={i * 100}>
              <div className="flex items-start gap-6 border-t border-divider pt-8">
                <span className="mt-1 text-sm text-warm-grey-light">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl text-charcoal">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-warm-grey">
                    {phase.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={200}>
          <div className="mt-14">
            <Link
              href="/approach"
              className="text-sm tracking-wide text-warm-grey underline decoration-divider underline-offset-4 transition-opacity hover:opacity-60"
            >
              Learn more about our approach
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Selected Work */}
      <section className="bg-cream-dark">
        <div className="mx-auto max-w-3xl px-6 py-28 md:py-36">
          <FadeIn>
            <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
              Selected Work
            </p>
            <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
              Stories of creation.
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-warm-grey">
              Selected work coming soon. We are currently partnering with our
              first founders — their stories will be shared here.
            </p>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="mt-10">
              <Link
                href="/work"
                className="text-sm tracking-wide text-warm-grey underline decoration-divider underline-offset-4 transition-opacity hover:opacity-60"
              >
                View all work
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-2xl px-6 py-28 md:py-36">
        <FadeIn>
          <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
            Begin a Conversation
          </p>
          <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
            Ready to begin?
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-warm-grey">
            Origin works with a small number of founders at any time. If
            you&apos;re building something meaningful and need help giving it
            form, we&apos;d like to hear from you.
          </p>
          <div className="mt-10">
            <a
              href="mailto:hello@origin.studio"
              className="inline-block border border-charcoal px-8 py-3.5 text-sm tracking-wide text-charcoal transition-all hover:bg-charcoal hover:text-cream"
            >
              hello@origin.studio
            </a>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
