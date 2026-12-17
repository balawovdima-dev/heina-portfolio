"use client";

/**
 * Shared chrome for the case-study pages: reading-progress bar + sticky header
 * (CaseHeader) and the "Next project" block (NextProject). Each page passes its
 * theme; the looks come from the static exports, see ./case-chrome.css.
 */

import Link from "next/link";
import { useEffect, useRef } from "react";
import "./case-chrome.css";

export type CaseTheme = "lumieres" | "kolyska" | "chanra" | "lumina";

export function CaseHeader({ theme }: { theme: CaseTheme }) {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      bar.style.width = `${p * 100}%`;
      // Lumina's bar turns rainbow near the end of the story.
      bar.classList.toggle("cc-end", p > 0.85);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className={`cc cc-progress cc--${theme}`} ref={progressRef} />
      <header className={`cc cc-head cc--${theme}`}>
        <Link className="cc-brand" href="/">
          <i />
          V.HEINA
        </Link>
        <nav>
          <Link href="/#work">← All work</Link>
          <Link href="/#about">Meet me</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>
    </>
  );
}

type NextProjectProps = {
  theme: CaseTheme;
  href: string;
  title: string;
  /** Small caption on the right, e.g. "03 — Hospitality branding". */
  caption: string;
  /** Kicker above the title. */
  kicker?: string;
};

export function NextProject({ theme, href, title, caption, kicker = "Next project" }: NextProjectProps) {
  return (
    <Link className={`cc cc-next cc--${theme}`} href={href}>
      <div>
        <span className="cc-mono cc-kicker">{kicker}</span>
        <h3>
          <span className="cc-hl">{title}</span> →
        </h3>
      </div>
      <span className="cc-mono">{caption}</span>
    </Link>
  );
}
