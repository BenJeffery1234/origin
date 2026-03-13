"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setHidden(currentScrollY > lastScrollY && currentScrollY > 100);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="bg-cream/90 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
          <Link
            href="/"
            className="font-serif text-xl tracking-tight text-charcoal"
          >
            Origin
          </Link>
          <ul className="flex items-center gap-8 text-sm tracking-wide text-warm-grey">
            <li>
              <Link
                href="/approach"
                className="transition-opacity hover:opacity-60"
              >
                Approach
              </Link>
            </li>
            <li>
              <Link
                href="/work"
                className="transition-opacity hover:opacity-60"
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                href="/journal"
                className="transition-opacity hover:opacity-60"
              >
                Journal
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="transition-opacity hover:opacity-60"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
