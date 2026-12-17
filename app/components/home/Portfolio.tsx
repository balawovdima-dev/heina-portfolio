"use client";

/**
 * Veronika Heina — portfolio home page (rendered by app/page.tsx).
 * Styles live in ./portfolio.css and are scoped under the `.vh-home` wrapper
 * that app/page.tsx renders around this component. Images: /public/img/...
 */

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import "./portfolio.css";

/* ───────────────────────── data ───────────────────────── */

type Project = {
  id: string;
  href: string;
  img: string;
  alt: string;
  pos: string;
  kicker: string;
  title: string;
  lead: string;
  tags: string;
};

const PROJECTS: Project[] = [
  {
    id: "lumieres",
    href: "/lumieres",
    img: "/img/fg/card-lumieres.jpg",
    alt: "Lumières",
    pos: "center 30%",
    kicker: "01 — UX/UI design",
    title: "Lumières",
    lead: "A film platform to track, rate and discuss movies.",
    tags: "UX research · Design system · Web & mobile UI",
  },
  {
    id: "kolyska",
    href: "/kolyska",
    img: "/img/fg/card-kolyska.webp",
    alt: "Kolyska — pouch, tag, story card and business cards",
    pos: "center 40%",
    kicker: "02 — Brand concept & identity",
    title: "Kolyska",
    lead: "Brand identity for a handmade toy shop.",
    tags: "Concept · Storytelling · Branding · Packaging",
  },
  {
    id: "chanra",
    href: "/chanra",
    img: "/img/fg/card-chanra.webp",
    alt: "Chanra — eight crystal menus on a bar counter",
    pos: "center 55%",
    kicker: "03 — Hospitality branding",
    title: "Chanra",
    lead: "Crystal-themed bar concept and menu.",
    tags: "Concept · Menu design · Illustration · Print",
  },
  {
    id: "lumina",
    href: "/lumina",
    img: "/img/fg/card-lumina.webp",
    alt: "Lumina",
    pos: "center",
    kicker: "04 — Author & illustrator",
    title: "Lumina",
    lead: "A glowing fairy tale — written, drawn and designed by me.",
    tags: "Storytelling · Illustration · Editorial design",
  },
];

const MENU = [
  { label: "Lumières", tag: "UX/UI", href: "/lumieres" },
  { label: "Kolyska", tag: "BRANDING", href: "/kolyska" },
  { label: "Chanra", tag: "HOSPITALITY", href: "/chanra" },
  { label: "Lumina", tag: "BOOK", href: "/lumina" },
  { label: "Social & motion", tag: "VIDEO", href: "#social" },
];

type Experience = {
  kicker: string;
  title: string;
  lead: string;
  desc: ReactNode;
  tags: string;
  link?: { href: string; label: string };
};

const EXPERIENCE: Experience[] = [
  {
    kicker: "Video & social media",
    title: "Art by Numbers",
    lead: "Videos and content for a brand.",
    desc: (
      <>
        <b className="pk">2</b> years as the brand’s first videographer — my
        filming format became the standard in the niche, with videos reaching
        millions of views. Mentored the next videographer and ran the brand’s
        Instagram page.
      </>
    ),
    tags: "Videography · Editing · Content · SMM",
    link: {
      href: "https://www.instagram.com/art_bynumbers_ua/",
      label: "Art by Numbers on Instagram",
    },
  },
  {
    kicker: "Social media design",
    title: "YouWin Camp",
    lead: "Carousels for a surf camp in Portugal.",
    desc: (
      <>
        Designed Instagram posts and carousels for the camp and kept one
        recognizable visual style across the feed.
      </>
    ),
    tags: "Social media design · Carousels · Typography",
    link: {
      href: "https://www.instagram.com/yw_camp/",
      label: "YouWin Camp on Instagram",
    },
  },
  {
    kicker: "Social media design · now",
    title: "Riviera Camp",
    lead: "Carousels for a kids' camp by the sea.",
    desc: (
      <>
        <b className="pk">3</b> carousels a week — from layout to client review
        and final slides. Created the bright visual style of the page.
      </>
    ),
    tags: "Carousels · Social media design · Client work",
  },
];

const TRAITS = [
  {
    title: "Storyteller...",
    text: "I wrote and illustrated my own children's book. I read a lot, and I like brands and designs that tell a story.",
  },
  {
    title: "People person...",
    text: "I'm into psychology, and I've worked as an English teacher, in sales and as a camp counselor. I like understanding people — and I know how to explain an idea so it clicks.",
  },
  {
    title: "Not afraid to start first...",
    text: "At Art by Numbers I was the first videographer and came up with my own filming format — later other brands in the niche started using it too.",
  },
  {
    title: "Tech-minded creative...",
    text: "I graduated with honours in Computer Science, so I understand how designs are built — and I still choose the creative side.",
  },
  {
    title: "Curious explorer...",
    text: "I've been to 15 countries, I love dancing and discovering new places. Right now I live in Brașov, Romania.",
  },
];

const CONTACT = {
  email: "hello@example.com", // TODO: real email
  cv: "#", // TODO: link to CV PDF
  socials: [
    { label: "Behance", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};

const pad2 = (n: number) => String(n).padStart(2, "0");

/* ───────────────────────── hooks ───────────────────────── */

/**
 * Featured work: when you scroll more than 60% towards the next card
 * (40% when scrolling up), the page glides to that card.
 * Wheel / touch / keyboard cancels the glide.
 */
function useCardSnap(stackRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const cards = Array.from(stack.querySelectorAll<HTMLElement>(".scard"));
    if (cards.length < 2) return;

    const root = document.documentElement;
    const offset = () =>
      (document.querySelector("header")?.offsetHeight ?? 0) + 24;
    const tops = () =>
      cards.map(
        (c) => c.getBoundingClientRect().top + window.scrollY - offset(),
      );

    let lastY = window.scrollY;
    let dir = 1;
    let rafId: number | null = null;
    let timer: number | undefined;

    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        root.style.scrollBehavior = "";
      }
    };

    const glideTo = (y: number) => {
      stop();
      const y0 = window.scrollY;
      const d = y - y0;
      if (Math.abs(d) < 4) return;
      const T = Math.min(650, Math.max(380, Math.abs(d) * 0.45));
      const t0 = performance.now();
      root.style.scrollBehavior = "auto";
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / T);
        const e = 1 - Math.pow(1 - k, 3);
        window.scrollTo(0, y0 + d * e);
        if (k < 1) rafId = requestAnimationFrame(step);
        else {
          rafId = null;
          root.style.scrollBehavior = "";
        }
      };
      rafId = requestAnimationFrame(step);
    };

    const check = () => {
      if (rafId !== null) return;
      const y = window.scrollY;
      const T = tops();
      for (let i = 0; i < T.length - 1; i++) {
        if (y > T[i] + 2 && y < T[i + 1] - 2) {
          const p = (y - T[i]) / (T[i + 1] - T[i]);
          if (dir > 0 && p > 0.6) glideTo(T[i + 1]);
          else if (dir < 0 && p < 0.4) glideTo(T[i]);
          return;
        }
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) dir = y > lastY ? 1 : -1;
      lastY = y;
      if (rafId !== null) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(check, 140);
    };

    const cancelEvents = ["wheel", "touchstart", "keydown"] as const;
    window.addEventListener("scroll", onScroll, { passive: true });
    cancelEvents.forEach((ev) =>
      window.addEventListener(ev, stop, { passive: true }),
    );

    return () => {
      stop();
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      cancelEvents.forEach((ev) => window.removeEventListener(ev, stop));
    };
  }, [stackRef]);
}

/* ───────────────────────── sections ───────────────────────── */

function Header() {
  return (
    <header>
      <a className="brand" href="#top">
        <i />
        V.HEINA
      </a>
      <nav>
        <a href="#about">meet me</a>
        <div className="drop">
          <a className="dropbtn" href="#work">
            my projects
            <svg className="chev" viewBox="0 0 12 8" aria-hidden="true">
              <path d="M1 1.5l5 5 5-5" />
            </svg>
          </a>
          <div className="menu">
            {MENU.map((m) => (
              <a key={m.label} href={m.href}>
                {m.label} <span>{m.tag}</span>
              </a>
            ))}
          </div>
        </div>
        <a href="#social">content creation</a>
        <a className="cta" href="#contact">
          Contact me
          <img
            className="ico"
            src="/img/fg/icons/contact-arrow.svg"
            alt=""
            aria-hidden="true"
          />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <main className="fh" id="top">
      <div className="fh-bar" />
      <div className="fh-creative">Creative</div>
      <div className="fh-pf">Portfolio</div>
      <div className="fh-yr">
        2026
        <img src="/img/fg/icons/year-underline.svg" alt="" aria-hidden="true" />
      </div>
      <div className="fh-photo">
        <img src="/img/fg/hero-photo.png" alt="Veronika Heina" />
      </div>
      <div className="fh-intro">
        <p className="fh-lead">
          I blend research and art into meaningful design.
        </p>
        <p>
          From user journeys and design systems to illustration, packaging and
          typography — I love both sides of design.
        </p>
        <p>
          Recently graduated and looking for a team where I can grow and make
          things people remember.
        </p>
        <div className="fh-skills">Branding · UX/UI · Packaging</div>
      </div>
      <img
        className="fh-arrow"
        src="/img/fg/icons/hero-arrow.svg"
        alt=""
        aria-hidden="true"
      />
      <div className="fh-role">Graphic &amp; UX/UI Designer</div>
      <div className="fh-pill" />
      <h1 className="fh-name">Veronika Heina</h1>
    </main>
  );
}

function FeaturedWork() {
  const stackRef = useRef<HTMLDivElement>(null);
  useCardSnap(stackRef);

  return (
    <section id="work">
      <div className="sh">
        <h2 className="osw">
          <span className="hl">Featured work</span>
        </h2>
      </div>
      <div className="stack" ref={stackRef}>
        {PROJECTS.map((p, i) => (
          <a
            key={p.id}
            className="scard"
            id={p.id}
            href={p.href}
            style={{ "--i": i } as CSSProperties}
          >
            <div className="sin">
              <img src={p.img} alt={p.alt} style={{ objectPosition: p.pos }} />
              <span className="scount mono">
                {pad2(i + 1)} / {pad2(PROJECTS.length)}
              </span>
              <div className="sinfo">
                <span className="mono">{p.kicker}</span>
                <h3 className="osw">{p.title}</h3>
                <p className="lead">{p.lead}</p>
                <span className="tags mono">{p.tags}</span>
              </div>
              <span className="pgo">→</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function DiplomaReview() {
  return (
    <section id="review">
      <div className="sh">
        <h2 className="osw">
          <span className="hl">Diploma review</span>
        </h2>
      </div>
      <p className="rvsub">
        My Lumières diploma project was graded <b className="pk">100</b> out of
        100.
      </p>
      <div className="rvw">
        <div className="rq">
          <p className="quote1">
            “A high level of professional training and independent
            decision-making.”
          </p>
          <p className="quote2">
            She applied modern approaches to designing digital products. The
            design system and UI components show a clear understanding of reuse,
            standardisation and maintainability. The work has practical value.
          </p>
          <div className="who">
            <span className="mono">Tetiana Sudavna · Thesis supervisor</span>
            <span className="mono muted">
              Review of the Lumières diploma project · Odesa Technological
              University “STEP”
            </span>
          </div>
          <div className="rbtns">
            <span className="grade">
              <b>Excellent</b> · 100 / 100
            </span>
            <a className="view main" href="/review#en">
              Read the full review →
            </a>
            <a className="view" href="/review#ua">
              Original (UA)
            </a>
          </div>
        </div>
        <a className="rdoc" href="/review#en">
          <img
            src="/img/review.jpg"
            alt="Original review document in Ukrainian"
          />
        </a>
      </div>
    </section>
  );
}

function SocialMotion() {
  return (
    <section id="social">
      <div className="sh">
        <h2 className="osw">
          <span className="hl">Social &amp; motion</span>
        </h2>
      </div>
      <p className="xpintro">
        Besides branding and UX/UI, I create content for brands — from filming
        and editing videos to designing Instagram carousels.
      </p>
      <div className="xp">
        {EXPERIENCE.map((x, i) => (
          <div className="xprow" key={x.title}>
            <span className="xpn mono">{pad2(i + 1)}</span>
            <div className="xpmain">
              <span className="mono xpk">{x.kicker}</span>
              <h3 className="osw">
                <span className="hl">{x.title}</span>
              </h3>
              <p className="lead">{x.lead}</p>
            </div>
            <div className="xpdesc">
              <p>{x.desc}</p>
              <span className="tags mono">{x.tags}</span>
            </div>
            {x.link ? (
              <a
                className="xpgo"
                href={x.link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={x.link.label}
              >
                ↗
              </a>
            ) : (
              <span className="xpgo now mono">Now</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function MeetMe() {
  const [open, setOpen] = useState<number | null>(null);

  // Close the open trait when clicking anywhere outside a trait pill
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest(".sb")) setOpen(null);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  return (
    <section id="about">
      <div className="sh">
        <h2 className="osw">
          <span className="hl">Meet me</span>
        </h2>
      </div>
      <div className="simwrap">
        <div className="simstage">
          <svg className="plumbob" viewBox="0 0 40 70" aria-hidden="true">
            <path d="M20 0 L36 30 L20 70 L4 30 Z" fill="#7BD96B" />
            <path d="M20 0 L36 30 L20 36 Z" fill="#A6EE97" />
            <path d="M20 36 L36 30 L20 70 Z" fill="#4FB548" />
          </svg>
          <img
            className="meimg"
            src="/img/me-outline.png"
            alt="Veronika Heina"
          />
          {TRAITS.map((t, i) => (
            <button
              key={t.title}
              type="button"
              className={`sb t${i + 1}${open === i ? " open" : ""}`}
              aria-expanded={open === i}
              onClick={() => setOpen((cur) => (cur === i ? null : i))}
            >
              <span className="sbt">{t.title}</span>
              <span className="sbd">{t.text}</span>
            </button>
          ))}
          <p className="sbhint mono">Hover or tap a trait</p>
        </div>

        <div className="meettxt meettxt2">
          <p className="hi">Hi, I’m Veronika!</p>
          <p>
            <b>Graphic &amp; UX/UI designer</b> who loves building concepts —
            the idea, the story and the system behind it.
          </p>
          <p>
            I design{" "}
            <b>
              brand identities, interfaces, packaging and social media content
            </b>
            , and I think everything through to the last detail.
          </p>
          <p>
            Based in Brașov, Romania. <b>Open to full-time remote work.</b>
          </p>
          <div className="btns">
            <a className="cta" href="#contact">
              Let’s talk →
            </a>
            <a className="ghost" href={CONTACT.cv}>
              Download CV ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact">
      <span className="mono lbl">Contact</span>
      <h2 className="osw">
        Got an idea?
        <br />
        <em>Let’s bring it to life</em>
      </h2>
      <a className="mail" href={`mailto:${CONTACT.email}`}>
        {CONTACT.email}
      </a>
      <div className="links">
        {CONTACT.socials.map((s) => (
          <a key={s.label} href={s.href}>
            {s.label} ↗
          </a>
        ))}
        <a href={CONTACT.cv}>CV (PDF) ↗</a>
      </div>
      <div className="fb mono">
        <span>© 2026 Veronika Heina</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function Portfolio() {
  return (
    <>
      <Header />
      <Hero />
      <FeaturedWork />
      <DiplomaReview />
      <SocialMotion />
      <MeetMe />
      <Footer />
    </>
  );
}
