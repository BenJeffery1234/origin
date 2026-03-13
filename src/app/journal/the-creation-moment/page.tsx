import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The creation moment — Origin Journal",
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
          <time>3 March 2026</time>
          <span>&middot;</span>
          <span>4 min read</span>
        </div>
        <h1 className="mt-4 font-serif text-3xl leading-snug text-charcoal md:text-5xl">
          The creation moment
        </h1>
      </header>
      <div className="mt-12 space-y-6 text-lg leading-relaxed text-warm-grey">
        <p>
          There is a point in every venture where the idea stops being abstract
          and starts becoming real. It is not a single dramatic event. It is
          quieter than that — a gradual crystallisation, a moment of recognition
          where everything clicks into place.
        </p>
        <p>
          We call it the creation moment. It is the point where the thinking
          becomes clear, the story makes sense, and the brand begins to emerge.
          It is what Origin exists for.
        </p>
        <h2 className="mt-4 font-serif text-2xl text-charcoal">
          Before the moment
        </h2>
        <p>
          Before the creation moment, there is often a period of productive
          confusion. The founder knows what they want to build, but the language
          is not yet right. The visual identity does not yet exist. The strategy
          is felt rather than articulated.
        </p>
        <p>
          This is normal and even necessary. The confusion is not a sign that
          something is wrong — it is a sign that the idea is complex enough to
          matter. Simple ideas do not need this process. The ideas that change
          things always do.
        </p>
        <h2 className="mt-4 font-serif text-2xl text-charcoal">
          Recognising the moment
        </h2>
        <p>
          The creation moment often arrives quietly. It might be a sentence in a
          working session that suddenly captures the entire venture. It might be
          a design direction that makes the founder say, &ldquo;That&apos;s
          it.&rdquo; It might be the first time the brand is presented as a
          whole and everything feels coherent.
        </p>
        <p>
          What marks the creation moment is alignment. The strategy, the
          narrative and the design all point in the same direction. The idea has
          found its form.
        </p>
        <h2 className="mt-4 font-serif text-2xl text-charcoal">
          After the moment
        </h2>
        <p>
          After the creation moment, things accelerate. Decisions that were
          difficult become obvious. The founder speaks about their venture with
          new clarity and confidence. The brand works as a system — each new
          expression feels natural rather than forced.
        </p>
        <p>
          This is the transformation we work towards. Not just a set of
          deliverables, but a fundamental shift in how the venture presents
          itself and how the world receives it.
        </p>
      </div>
    </article>
  );
}
