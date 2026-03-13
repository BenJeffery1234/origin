import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Approach — Origin",
  description:
    "How Origin works with founders: four phases from clarifying the idea to evolving the brand.",
};

const phases = [
  {
    title: "Origin Session",
    subtitle: "Clarify the thinking.",
    description:
      "Before anything is designed, the idea needs to be understood. The Origin Session is a focused engagement where we work with the founder to articulate what the venture is, who it serves, and why it matters. We examine the competitive landscape, identify the strategic position, and find the narrative that makes the idea legible to others.",
    outcomes: [
      "A clear articulation of the venture's purpose and position",
      "Founder narrative — the story told in the founder's own voice",
      "Strategic foundations for brand and communication",
    ],
  },
  {
    title: "Origin Brand",
    subtitle: "Develop the identity.",
    description:
      "With the strategic thinking in place, we develop the brand. This is where the venture begins to have a face, a voice, a visual language. We work across naming, identity design, tone of voice and creative direction to build a brand system that is both distinctive and flexible enough to grow.",
    outcomes: [
      "Brand identity — logo, typography, colour, visual system",
      "Tone of voice and messaging framework",
      "Creative direction for all future expressions",
    ],
  },
  {
    title: "Origin Expression",
    subtitle: "Design the artefacts.",
    description:
      "The brand needs to live somewhere. Origin Expression is where we design and build the things that carry the brand into the world — the website, the pitch deck, the launch materials, the product interface. Each artefact is designed to embody the brand and serve the venture's immediate needs.",
    outcomes: [
      "Website design and development",
      "Pitch materials and investor narratives",
      "Launch assets and brand collateral",
    ],
  },
  {
    title: "Origin Partnership",
    subtitle: "Evolve together.",
    description:
      "Ventures change as they grow. The brand should evolve with them. Origin Partnership is an ongoing relationship where we continue to support the venture — refining the brand, designing new expressions, and ensuring the creative work stays aligned with the venture's direction.",
    outcomes: [
      "Ongoing brand stewardship and evolution",
      "New expressions as the venture grows",
      "Strategic creative counsel",
    ],
  },
];

export default function ApproachPage() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-charcoal md:text-6xl">
          Our approach.
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-warm-grey">
          From the first conversation to a living brand, Origin guides founders
          through four phases of creation.
        </p>
      </section>

      {/* Before & After */}
      <section className="bg-cream-dark">
        <div className="mx-auto max-w-3xl px-6 py-28 md:py-36">
          <FadeIn>
            <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
              The transformation.
            </h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2">
              <div>
                <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
                  Before Origin
                </p>
                <ul className="space-y-3 text-base leading-relaxed text-warm-grey">
                  <li>The idea is clear to the founder but hard to explain</li>
                  <li>The brand doesn&apos;t yet exist or feels provisional</li>
                  <li>Investors and customers can&apos;t see the full picture</li>
                  <li>The venture feels smaller than the ambition behind it</li>
                </ul>
              </div>
              <div>
                <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
                  After Origin
                </p>
                <ul className="space-y-3 text-base leading-relaxed text-warm-grey">
                  <li>The idea is articulated with clarity and conviction</li>
                  <li>The brand is distinctive, considered and complete</li>
                  <li>Every touchpoint communicates the venture&apos;s value</li>
                  <li>The venture looks and feels as ambitious as it is</li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Phases */}
      {phases.map((phase, i) => (
        <section
          key={phase.title}
          className={i % 2 === 1 ? "bg-cream-dark" : ""}
        >
          <div className="mx-auto max-w-3xl px-6 py-28 md:py-36">
            <FadeIn>
              <p className="mb-2 text-sm text-warm-grey-light">
                Phase 0{i + 1}
              </p>
              <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
                {phase.title}
              </h2>
              <p className="mt-2 font-serif text-xl text-warm-grey">
                {phase.subtitle}
              </p>
              <p className="mt-8 text-lg leading-relaxed text-warm-grey">
                {phase.description}
              </p>
              <div className="mt-10">
                <p className="mb-4 text-sm uppercase tracking-widest text-warm-grey-light">
                  What you receive
                </p>
                <ul className="space-y-2">
                  {phase.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="text-base leading-relaxed text-warm-grey"
                    >
                      — {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </section>
      ))}

      {/* What to expect */}
      <section className="mx-auto max-w-2xl px-6 py-28 md:py-36">
        <FadeIn>
          <h2 className="font-serif text-3xl leading-snug text-charcoal md:text-4xl">
            What to expect.
          </h2>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-warm-grey">
            <p>
              Every engagement begins with a conversation. We listen carefully,
              ask honest questions, and determine whether Origin is the right
              partner for your venture.
            </p>
            <p>
              We work with a small number of founders at any time. This is
              deliberate. The work requires focus, and we believe the best
              creative outcomes come from depth, not volume.
            </p>
            <p>
              The timeline depends on the scope, but most engagements move
              through the first three phases in eight to twelve weeks. Partnership
              is ongoing.
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
