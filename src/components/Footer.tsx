import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-divider">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center md:px-10">
        <div>
          <p className="font-serif text-lg text-charcoal">Origin</p>
          <p className="mt-1 text-sm text-warm-grey">
            A creation studio for thoughtful founders.
          </p>
        </div>
        <div className="flex items-center gap-8 text-sm text-warm-grey">
          <Link href="/approach" className="transition-opacity hover:opacity-60">
            Approach
          </Link>
          <Link href="/work" className="transition-opacity hover:opacity-60">
            Work
          </Link>
          <Link href="/journal" className="transition-opacity hover:opacity-60">
            Journal
          </Link>
          <a
            href="mailto:hello@origin.studio"
            className="transition-opacity hover:opacity-60"
          >
            hello@origin.studio
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-divider px-6 py-6 md:px-10">
        <p className="text-xs text-warm-grey-light">
          &copy; {new Date().getFullYear()} Origin Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
