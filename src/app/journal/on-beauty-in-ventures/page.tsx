import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "On beauty in ventures — Origin Journal",
};

export default function Post() {
  return (
    <article className="mx-auto max-w-2xl px-6 pb-28 pt-40 md:pb-36">
      <Link
        href="/journal"
        className="text-sm text-warm-grey-light transition-opacity hover:opacity-60"
      >
        &larr; Journal
      </Link>
      <header className="mt-8">
        <div className="flex items-center gap-4 text-sm text-warm-grey-light">
          <time>24 February 2026</time>
          <span>&middot;</span>
          <span>6 min read</span>
        </div>
        <h1 className="mt-4 font-serif text-3xl leading-snug text-charcoal md:text-5xl">
          On beauty in ventures
        </h1>
      </header>
      <div className="mt-12 space-y-6 text-lg leading-relaxed text-warm-grey">
        <p>
          Beauty in the context of a new venture is frequently misunderstood. It
          is treated as a surface concern — something to add once the important
          work is done. Logo, colours, a nice website. Polish applied at the
          end.
        </p>
        <p>
          This fundamentally misreads what beauty does and why it matters.
        </p>
        <h2 className="mt-4 font-serif text-2xl text-charcoal">
          Beauty as signal
        </h2>
        <p>
          When a venture presents itself beautifully, it communicates something
          beyond aesthetics. It signals care. It signals that the people behind
          this idea have thought deeply not just about what they are building,
          but about how it meets the world. It signals conviction — the
          confidence to commit to a specific visual and verbal language rather
          than hedging with something generic.
        </p>
        <p>
          Investors read these signals, whether consciously or not. Customers
          certainly do. A venture that looks considered feels more trustworthy
          than one that looks improvised. Not because appearances are everything,
          but because they are evidence of how the team thinks and operates.
        </p>
        <h2 className="mt-4 font-serif text-2xl text-charcoal">
          The discipline of beauty
        </h2>
        <p>
          Creating something beautiful requires discipline. It requires saying no
          to things that do not belong. It requires making decisions rather than
          deferring them. It requires understanding that every element — every
          typeface, every colour choice, every word — is a decision that either
          strengthens or weakens the whole.
        </p>
        <p>
          This discipline is not separate from the work of building a venture.
          It is the same discipline. The founder who can articulate their idea
          with precision, who can design a product with clarity, who can build a
          team with intention — this is the same quality of mind that produces
          beauty.
        </p>
        <h2 className="mt-4 font-serif text-2xl text-charcoal">
          Beauty and meaning
        </h2>
        <p>
          The most compelling ventures are those where beauty and meaning are
          inseparable. The design is not applied to the idea — it emerges from
          it. The visual language reflects the values. The tone of voice carries
          the conviction. Everything coheres.
        </p>
        <p>
          This is what we work towards at Origin. Not beauty for its own sake,
          but beauty as the natural expression of an idea that has been thought
          through with care. When the thinking is clear and the purpose is
          strong, beauty follows.
        </p>
        <p>
          And when it does, people notice. Not because they can articulate why
          something feels right, but because they can feel that it does. That
          feeling is one of the most powerful assets a new venture can have.
        </p>
      </div>
    </article>
  );
}
