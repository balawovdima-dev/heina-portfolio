"use client";

/**
 * Lumières — UX/UI case study (rendered by app/lumieres/page.tsx).
 * Ported 1:1 from the static lumieres.html export. Styles live in ./lumieres.css,
 * scoped under the `.lm` wrapper. Images: /public/img/lm2/...
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { CaseHeader, NextProject } from "../components/case/CaseChrome";
import "./lumieres.css";

/* ───────────────────────── data ───────────────────────── */

const img = (name: string) => `/img/lm2/${name}.jpg`;

type Shot = { src: string; alt: string };
type Open = (shot: Shot) => void;

const CONTEXT: ReactNode[] = [
  <>Growing popularity of <span className="hlt">online communities</span> for discussing films.</>,
  <>A need for <span className="hlt">personalised recommendations</span>.</>,
  <>Not enough <span className="hlt">social interaction</span> on existing platforms.</>,
  <>Film communities need modern <span className="hlt">UX/UI design</span>.</>,
];

const BARS = [
  { label: "Navigation", value: "35%", w: "100%" },
  { label: "Interface (UI)", value: "25%", w: "71%" },
  { label: "Personalisation", value: "20%", w: "57%" },
  { label: "Social interaction", value: "20%", w: "57%" },
];

const ISSUES = [
  "Hard to get started for new users.",
  "Unintuitive navigation — key features are hidden.",
  "An outdated interface that hurts engagement.",
  "Few ways to interact with other users.",
  "Weak visual hierarchy — important information gets missed.",
];

const PERSONAS = [
  {
    name: "Olena",
    photo: img("p-olena"),
    nick: "“The impression archivist”",
    meta: "26 · Kyiv · Brand designer · iPhone, MacBook",
    quote: "“I don't just watch a film — I want to write it down, talk about it, and come back a year later to see how I've changed.”",
    goals: [
      "Keep a personal film diary with notes",
      "Find lesser-known films through people with similar taste",
      "Make themed lists and share them",
    ],
    pains: [
      "IMDb has no room for reflection — only a rating",
      "Streaming recommendations feel boring and the same",
      "Friends forget titles — conversations fall apart",
    ],
  },
  {
    name: "Max",
    photo: img("p-max"),
    nick: "“The weekend viewer”",
    meta: "31 · Lviv · Backend developer · Android, Windows",
    quote: "“The longest part of the evening isn't the film — it's half an hour of scrolling Netflix. I just want someone to tell me what to watch.”",
    goals: [
      "Quickly pick a film to watch with his partner",
      "Don't miss the big new releases",
      "See what friends are watching — without scrolling",
    ],
    pains: [
      "Choice paralysis on streaming services",
      "Doesn't trust critics — wants ratings from “people like me”",
      "Forgets what he has already watched",
    ],
  },
];

const STAGES = [
  { name: "Discovery", time: "~5 min" },
  { name: "Sign-up", time: "~3 min" },
  { name: "First look", time: "~7 min" },
  { name: "First entry", time: "Evening 1" },
  { name: "Library", time: "Weeks 1–2" },
  { name: "Community", time: "Weeks 3–4" },
];

const THOUGHTS = [
  "“Looks interesting, worth a try”",
  "“Quick, with Google — okay”",
  "“Oh, it's all intuitive — figured it out right away”",
  "“Finally a place for my thoughts on a film”",
  "“Everything I've watched is here — handy”",
  "“I've found my place”",
];

const PAINS = [
  "No platform where I can keep everything",
  "“Yet another sign-up”",
  "Recommendations feel too generic",
  "Hard to put thoughts into words right after a film",
  "No import from Netflix",
  "Wants to see more friends on the platform",
];

const OPPORTUNITIES = [
  "A bright landing page with real reviews",
  "One-tap OAuth · skip to the app, email reminder later",
  "Recommendations from real people, not an algorithm",
  "Search in Ukrainian and English · examples from others",
  "Drag-and-drop lists with covers",
  "Watch together with a friend or group · friends' activity feed",
];

// Emotion level (0–1) and label per CJM stage.
const EMOTION = [0.42, 0.3, 0.55, 0.86, 0.74, 0.94];
const EMOTION_NAMES = ["curious", "neutral", "engaged", "satisfied", "absorbed", "connected"];

type IaNode = { title: string; tag: string; text: string; chips?: string[]; dashed?: boolean };

const IA: { n: string; name: string; kind: string; nodes: IaNode[] }[] = [
  {
    n: "01",
    name: "Discover",
    kind: "Primary nav",
    nodes: [
      { title: "Films", tag: "idx", text: "The full catalogue — sort, filter and explore by genre.", chips: ["Film page", "Director", "Actor"] },
      { title: "Reviews", tag: "idx", text: "Community reviews, newest and most popular first.", chips: ["Review page", "Reviews on a film"] },
      { title: "Lists", tag: "idx", text: "Curated film collections published by members.", chips: ["List page"] },
      { title: "Threads", tag: "idx", text: "Discussions and forum conversations between members.", chips: ["Thread page"] },
      { title: "Community", tag: "hub", text: "Popular reviewers, lists and live activity." },
    ],
  },
  {
    n: "02",
    name: "Your account",
    kind: "Personal",
    nodes: [
      { title: "Search", tag: "tool", text: "Global search across the platform, scoped by type.", chips: ["All", "Films", "Members", "Lists", "Directors", "Actors"] },
      { title: "Profile", tag: "user", text: "A member's public page with tabbed activity views.", chips: ["Activity", "Watchlist", "Lists", "Reviews", "Threads", "Likes"] },
      { title: "Notifications", tag: "sys", text: "Activity, mentions and follows — with an empty state.", chips: ["Empty state"], dashed: true },
      { title: "Settings", tag: "sys", text: "Manage your account, profile and preferences.", chips: ["Profile", "Account", "Notifications"] },
    ],
  },
  {
    n: "03",
    name: "Access",
    kind: "Logged-out",
    nodes: [
      { title: "Log in", tag: "form", text: "Returning members sign in to their account." },
      { title: "Sign up", tag: "form", text: "Create an account and start a new film archive.", chips: ["Onboarding", "Pick four favourites"] },
    ],
  },
];

const FEATURES: { title: string; kicker: string; text: ReactNode; why: string; icon: ReactNode; ours?: boolean }[] = [
  {
    title: "Reviews",
    kicker: "Reviews & ratings",
    text: "Personal reviews and ratings for the films you've watched, with likes and replies.",
    why: "Users share impressions and build their taste and reputation — others read and quote their thoughts.",
    icon: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  },
  {
    title: "Watchlist",
    kicker: "Films to watch later",
    text: "A personal list of films you want to watch — added in one click.",
    why: "Nothing gets lost: everything that caught your eye waits in one place and tells you what to watch tonight.",
    icon: (
      <>
        <path d="M6 3h12v18l-6-4-6 4z" />
        <path d="M12 7v6M9 10h6" />
      </>
    ),
  },
  {
    title: "Lists",
    kicker: "Film collections",
    text: (
      <>
        Themed collections with <b>shared editing</b> — public or private, in your own order.
      </>
    ),
    why: "Curate cinema and discover new films together — from “best noir” to a shared list for movie night.",
    icon: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  },
  {
    title: "Threads",
    kicker: "Reddit-style discussions",
    text: (
      <>
        Discussions that grow into <b>reply threads</b>, with up and down votes.
      </>
    ),
    why: "Live, deep conversations about films — find answers and start a discussion on any topic.",
    icon: (
      <>
        <path d="M6 3v8a4 4 0 004 4h8" />
        <path d="M15 12l3 3-3 3" />
      </>
    ),
    ours: true,
  },
  {
    title: "Community",
    kicker: "Community hub",
    text: "Top reviewers, the best conversations and a live activity feed in one place.",
    why: "Find like-minded people and feel the community's pulse — film becomes a shared experience.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M16 4.5a3.5 3.5 0 010 7M18 14c2 .8 3 3 3 6" />
      </>
    ),
  },
];

const SWATCHES = [
  { name: "Primary background", use: "Main interface background", hex: "#12100E" },
  { name: "Primary white", use: "Headings and body text", hex: "#DCD8D3" },
  { name: "Accent", use: "Accents, buttons, active states", hex: "#D2A66A" },
  { name: "Secondary grey", use: "Secondary text, captions", hex: "#9B8F84" },
  { name: "Secondary white", use: "Secondary text, captions", hex: "#DACBBD" },
  { name: "Secondary black", use: "Cards and surfaces", hex: "#1A1714" },
  { name: "Danger", use: "Warnings for irreversible actions", hex: "#C95B4A" },
];

const OSW = "var(--font-oswald)";
const MAN = "var(--font-manrope)";

// Type scale, split into the two columns of the card.
const SCALE: { h: string; font: string; size: string; weight: string; style: CSSProperties }[][] = [
  [
    { h: "H1", font: "Oswald", size: "56 / 64 px", weight: "Regular", style: { fontFamily: OSW, fontSize: 40 } },
    { h: "H2", font: "Manrope", size: "48 / 56 px", weight: "Light", style: { fontFamily: MAN, fontWeight: 300, fontSize: 34 } },
    { h: "H3", font: "Oswald", size: "40 / 48 px", weight: "Regular", style: { fontFamily: OSW, fontSize: 30 } },
    { h: "H4", font: "Oswald", size: "36 / 46 px", weight: "Regular", style: { fontFamily: OSW, fontSize: 26 } },
  ],
  [
    { h: "H5", font: "Oswald", size: "32 / 42 px", weight: "Regular", style: { fontFamily: OSW, fontSize: 24 } },
    { h: "H6", font: "Manrope", size: "28 / 36 px", weight: "ExtraLight", style: { fontFamily: MAN, fontWeight: 200, fontSize: 22 } },
    { h: "H7", font: "Manrope", size: "24 / 32 px", weight: "Regular", style: { fontFamily: MAN, fontSize: 19 } },
    { h: "H8", font: "Oswald", size: "16 / 22 px", weight: "Light", style: { fontFamily: OSW, fontWeight: 300, fontSize: 16 } },
  ],
];

const RESULTS: { big: ReactNode; title: string; text: string }[] = [
  { big: <Count to={50} suffix="+" />, title: "Screens designed", text: "Desktop and mobile" },
  { big: <Count to={50} suffix="+" />, title: "UI components", text: "in the design system" },
  { big: <Count to={5} />, title: "Competitors", text: "analysed" },
  { big: <Count to={2} />, title: "User personas", text: "and empathy maps" },
  { big: <>CJM <small>+</small> IA</>, title: "Customer journey map", text: "and information architecture" },
  { big: "UI kit", title: "A complete design system", text: "and component library" },
  { big: <>2 <small>versions</small></>, title: "Desktop & mobile", text: "responsive interface" },
  { big: <Count to={3} />, title: "Team members", text: "on the project" },
];

const FINAL: Shot[] = [
  { src: img("screens-desktop"), alt: "Lumières desktop screens" },
  { src: img("screens-mobile"), alt: "Lumières mobile screens" },
];

/* ───────────────────────── small pieces ───────────────────────── */

const fmt = (n: number) => n.toLocaleString("en-US");

/** Counts up from 0 (ease-out cubic, 1.4 s) the first time it scrolls into view. */
function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - t0) / 1400);
          setValue(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {fmt(value)}
      {suffix}
    </span>
  );
}

function SectionHead({ num, title, accent, after, children }: { num: string; title: string; accent: string; after?: string; children: ReactNode }) {
  return (
    <div className="sh">
      <div>
        <div className="num mono">{num}</div>
        <h2 className="osw">
          {title} <span className="it">{accent}</span>
          {after && ` ${after}`}
        </h2>
      </div>
      <p>{children}</p>
    </div>
  );
}

function Zoom({ shot, open, className = "" }: { shot: Shot; open: Open; className?: string }) {
  return (
    <div className={`shot zoom ${className}`.trim()} onClick={() => open(shot)}>
      <img src={shot.src} alt={shot.alt} loading="lazy" />
    </div>
  );
}

/** CJM emotion curve: a smooth line through each stage's level, drawn in on reveal. */
function EmotionCurve() {
  const boxRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => setSize({ w: box.clientWidth, h: box.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  const { w: W, h: H } = size;
  const points = EMOTION.map((v, i) => [W / 12 + (i * W) / 6, H - 22 - v * (H - 58)]);
  let d = "";
  if (W) {
    d = `M${points[0][0]},${points[0][1]}`;
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1];
      const [c, e] = points[i];
      const m = (a + c) / 2;
      d += ` C${m},${b} ${m},${e} ${c},${e}`;
    }
  }

  useLayoutEffect(() => {
    const ln = lineRef.current;
    if (ln && d) ln.style.setProperty("--len", String(ln.getTotalLength()));
  }, [d]);

  const last = points[points.length - 1];

  return (
    <div className="emo" ref={boxRef}>
      <svg aria-hidden="true" viewBox={W ? `0 0 ${W} ${H}` : undefined}>
        <defs>
          <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D2A66A" stopOpacity=".28" />
            <stop offset="1" stopColor="#D2A66A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="ar" d={d && `${d} L${last[0]},${H} L${points[0][0]},${H}Z`} />
        <path className="ln" ref={lineRef} d={d} />
        {W > 0 &&
          points.map(([x, y], i) => (
            <g key={EMOTION_NAMES[i]}>
              <circle cx={x} cy={y} r={7} />
              <text x={x} y={y - 16}>
                {EMOTION_NAMES[i]}
              </text>
            </g>
          ))}
      </svg>
    </div>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function Lumieres() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [lightbox, setLightbox] = useState<Shot | null>(null);

  // Reveal `.rv` blocks as they scroll into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15 },
    );
    root.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close the lightbox with Escape.
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const open: Open = setLightbox;

  return (
    <div ref={rootRef}>
      <CaseHeader theme="lumieres" />

      {/* HERO */}
      <section className="hero">
        <span className="mono">01 — UX/UI design · Diploma project</span>
        <h1 className="logo">
          LUMI<em>È</em>RES
        </h1>
        <p className="lead">A film platform to track, rate and discuss movies.</p>
        <div className="cover">
          <img src="/img/fg/card-lumieres.jpg" alt="Lumières on a laptop and a phone" />
        </div>
        <div className="kcols">
          <div className="kc rv">
            <span className="kl mono">01 — Concept</span>
            <p>
              Lumières is a platform for people who don&apos;t just watch films — they want to{" "}
              <b>rate them, write about them and talk about them</b>. A UX/UI redesign inspired by Letterboxd.
            </p>
          </div>
          <div className="kc rv">
            <span className="kl mono">02 — Problem</span>
            <p>
              Film communities are strong, but they live on <b>outdated, unintuitive interfaces</b>. In 23,000+ reviews
              users kept naming the same pains: navigation, an old UI and no personalisation.
            </p>
          </div>
          <div className="kc rv">
            <span className="kl mono">03 — Outcome</span>
            <p>
              <b>50+ desktop and mobile screens</b>, a design system and UI kit, a logo and a recognisable dark,
              cinematic style — built on research, not guesses.
            </p>
          </div>
        </div>
        <div className="meta">
          <div>
            <span className="mono">Role</span>
            <b>UX/UI designer</b>
          </div>
          <div>
            <span className="mono">Team</span>
            <b>3 people</b>
          </div>
          <div>
            <span className="mono">Type</span>
            <b>
              Diploma · <em>100/100</em>
            </b>
          </div>
          <div>
            <span className="mono">Tools</span>
            <b>Figma</b>
          </div>
        </div>
      </section>

      {/* 01 CONTEXT */}
      <section>
        <SectionHead num="01 — Context" title="Why it" accent="matters">
          Film platforms are changing: strong communities still live on outdated, unintuitive interfaces — which creates
          a need for modern UX.
        </SectionHead>
        <div className="ctx">
          <ol className="nlist rv">
            {CONTEXT.map((text, i) => (
              <li key={i}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
          <div className="stats">
            <div className="stat card rv">
              <div className="big">
                <Count to={23000} suffix="+" />
              </div>
              <p>user reviews analysed</p>
              <span className="mono">Google Play Store · quantitative analysis</span>
            </div>
            <div className="stat card rv">
              <div className="big">
                <Count to={80} suffix="%+" />
              </div>
              <p>
                of users choose a <span className="g">dark theme</span> when they have the option
              </p>
              <span className="mono">Industry surveys · Android Authority</span>
            </div>
          </div>
        </div>
      </section>

      {/* 02 RESEARCH */}
      <section>
        <SectionHead num="02 — Research" title="What users" accent="struggle with">
          A quantitative analysis of 23,000+ Google Play reviews. Users mentioned <b>navigation, an outdated interface</b>{" "}
          and <b>no personalisation</b> most often.
        </SectionHead>
        <div className="res">
          <div className="rv">
            <h3 className="sub">How often problems were mentioned</h3>
            {BARS.map((bar) => (
              <div className="bar" key={bar.label}>
                <div className="bt">
                  <span>{bar.label}</span>
                  <b>{bar.value}</b>
                </div>
                <div className="track">
                  <i style={{ "--w": bar.w } as CSSProperties} />
                </div>
              </div>
            ))}
            <p className="note mono">Share of mentions relative to the most common problem</p>
          </div>
          <div className="rv">
            <h3 className="sub">Key issues</h3>
            <ol className="nlist">
              {ISSUES.map((text, i) => (
                <li key={text}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03 GOAL */}
      <div className="idea">
        <div>
          <div className="num mono">03 — The goal</div>
          <p className="q rv">
            A convenient, modern platform where film lovers <em>easily find content</em>, connect with the community and
            enjoy every step.
          </p>
        </div>
      </div>

      {/* 04 PERSONAS */}
      <section>
        <SectionHead num="04 — Personas" title="Who we" accent="design for">
          Two very different viewers: one wants a film diary, the other just wants to know what to watch tonight.
        </SectionHead>
        <div className="pers">
          {PERSONAS.map((p) => (
            <article className="pc card rv" key={p.name}>
              <div className="ph">
                <img src={p.photo} alt={`Persona ${p.name}`} />
                <div>
                  <h3 className="osw">{p.name}</h3>
                  <span className="it">{p.nick}</span>
                  <span className="mono">{p.meta}</span>
                </div>
              </div>
              <p className="pq">{p.quote}</p>
              <div className="pcols">
                <div>
                  <h4>GOALS</h4>
                  <ul>
                    {p.goals.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>PAINS</h4>
                  <ul>
                    {p.pains.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 05 CJM */}
      <section>
        <SectionHead num="05 — Customer journey" title="Olena's" accent="first month">
          Where the experience breaks — and what the product can do about it.
        </SectionHead>
        <p className="scen">
          Olena finds Lumières on Instagram, signs up, logs her first film, builds a library, starts talking to the
          community — and within a month decides whether this is <b>her</b> place.
        </p>
        <div className="cjw rv">
          <div className="cj">
            <div className="lab">Stage</div>
            {STAGES.map((s, i) => (
              <div className="st" key={s.name}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <b>{s.name}</b>
                <small>{s.time}</small>
              </div>
            ))}

            <div className="lab">Thoughts</div>
            {THOUGHTS.map((t) => (
              <div className="th" key={t}>
                {t}
              </div>
            ))}

            <div className="lab">Emotion</div>
            <EmotionCurve />

            <div className="lab pain">Pain points</div>
            {PAINS.map((t) => (
              <div className="pn" key={t}>
                {t}
              </div>
            ))}

            <div className="lab opp">Opportunities</div>
            {OPPORTUNITIES.map((t) => (
              <div className="op" key={t}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 IA */}
      <section>
        <SectionHead num="06 — Information architecture" title="The" accent="map" after="of the product">
          Three zones: discovering films, your own space, and access for new members.
        </SectionHead>
        <div className="ia" style={{ marginTop: 56 }}>
          {IA.map((g) => (
            <div className="grp rv" key={g.n}>
              <div className="gh card">
                <b>
                  <span>{g.n}</span>
                  {g.name}
                </b>
                <span className="mono">{g.kind}</span>
              </div>
              <div className="nodes">
                {g.nodes.map((node) => (
                  <div className="node card" key={node.title}>
                    <h4>
                      {node.title} <span>{node.tag}</span>
                    </h4>
                    <p>{node.text}</p>
                    {node.chips && (
                      <div className="chips">
                        {node.chips.map((c) => (
                          <span key={c} className={node.dashed ? "dash" : undefined}>
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 07 FEATURES */}
      <section>
        <SectionHead num="07 — Core features" title="The" accent="core" after="of the platform">
          Five features that work together — from personal impressions to a living film community.
        </SectionHead>
        <div className="feat">
          {FEATURES.map((f, i) => (
            <article className={`fc card rv${f.ours ? " ours" : ""}`} key={f.title}>
              <div className="top">
                <span className="ic">
                  <svg viewBox="0 0 24 24">{f.icon}</svg>
                </span>
                <span className="nn">{String(i + 1).padStart(2, "0")}</span>
              </div>
              {f.ours && <span className="badge">Our addition</span>}
              <h3 className="osw">{f.title}</h3>
              <span className="k mono">{f.kicker}</span>
              <p className="d">{f.text}</p>
              <div className="why">
                <span>— WHY</span>
                <p>{f.why}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 08 WIREFRAMES */}
      <section>
        <SectionHead num="08 — Wireframes & prototype" title="Structure" accent="first">
          50+ prototype screens with real transitions.
        </SectionHead>
        <div className="wf">
          <div className="txt rv">
            <p>
              Before the visual design I built <span className="g">wireframes — schematic layouts of the key screens</span>.
              This let us agree on page structure and navigation logic with the developers early on.
            </p>
            <p>
              The wireframes became an <span className="g">interactive prototype in Figma</span> — 50+ screens with real
              transitions that proved the navigation worked before development started.
            </p>
            <Zoom open={open} shot={{ src: img("proto-flow"), alt: "Figma prototype flows" }} />
            <span className="cap2 mono">Prototype flows in Figma</span>
          </div>
          <div className="rv">
            <Zoom open={open} shot={{ src: img("wireframes"), alt: "Wireframes of key screens" }} />
            <span className="cap2 mono">Wireframes · lists, reviews, home</span>
          </div>
        </div>
      </section>

      {/* 09 DESIGN SYSTEM */}
      <section>
        <SectionHead num="09 — Design system" title="Colour" accent="& type">
          A dark, monochrome, cinematic palette with one warm accent.
        </SectionHead>
        <div className="ds">
          <div className="rv">
            {SWATCHES.map((s) => (
              <div className="sw card" key={s.name}>
                <i style={{ background: s.hex }} />
                <div>
                  <b>{s.name}</b>
                  <small>{s.use}</small>
                </div>
                <code>{s.hex}</code>
              </div>
            ))}
          </div>
          <div className="rv">
            <div className="why2 card">
              <h4>
                Why dark only? <small>Dark-first</small>
              </h4>
              <div className="mini">
                <div>
                  <b>80%+</b>
                  <p>of users choose a dark theme when they have the option</p>
                </div>
                <div>
                  <b>83%</b>
                  <p>of Reddit users use dark mode</p>
                </div>
              </div>
              <ul className="dots">
                <li>Most media platforms (Netflix, Letterboxd, IMDb, Mubi) are dark-first.</li>
                <li>A dark background puts the focus on posters, stills and film content.</li>
                <li>Less visual noise when browsing a lot of content.</li>
                <li>Feels like watching a film in a cinema.</li>
              </ul>
            </div>
            <div className="why2 card">
              <h4>
                Why gold? <small>Warm accent</small>
              </h4>
              <p>
                A warm gold tone associated with <b>cinema, premieres and awards</b>. Unlike bright colours, it
                doesn&apos;t compete with posters and supports the brand&apos;s premium feel.
              </p>
            </div>
            <div className="why2 card">
              <h4>
                Accessibility <small>WCAG</small>
              </h4>
              <div className="acc">
                <span>Contrast checked against WCAG</span>
                <span>Readable on desktop &amp; mobile</span>
                <span>Contrast of interactive elements</span>
              </div>
            </div>
          </div>
        </div>

        <div className="ty">
          <div className="tf card rv">
            <div className="tt">
              <div className="aa f-osw" style={{ fontWeight: 400 }}>
                Aa
              </div>
              <div className="nm">
                <span className="mono">Display · Headings</span>
                <b className="osw">Oswald</b>
                <small>Light · Regular · Medium</small>
              </div>
            </div>
            <div className="abc f-osw" style={{ textTransform: "none" }}>
              AÁBCDEFG · abcdefg · 0123
            </div>
            <div className="spec f-osw">Premiere of the year — your favourite films in your archive</div>
            <ul className="ul">
              <li>Highly recognisable headings.</li>
              <li>Feels like film-poster typography.</li>
              <li>Works great at large sizes.</li>
            </ul>
          </div>
          <div className="tf card rv">
            <div className="tt">
              <div className="aa" style={{ fontFamily: MAN, fontWeight: 500 }}>
                Aa
              </div>
              <div className="nm">
                <span className="mono">Body · Interface</span>
                <b className="osw">Manrope</b>
                <small>ExtraLight → SemiBold</small>
              </div>
            </div>
            <div className="abc" style={{ fontFamily: MAN }}>
              AÁBCDEFG · abcdefg · 0123
            </div>
            <div className="spec f-man">Users share impressions, write reviews and discuss films in threads.</div>
            <ul className="ul">
              <li>Made for digital interfaces.</li>
              <li>Very readable on mobile.</li>
              <li>Handles long text — reviews, descriptions, comments.</li>
            </ul>
          </div>
        </div>
        <div className="scale card rv">
          <div className="hd">
            <span className="mono">Type scale · Desktop</span>
            <span className="mono g">Oswald · Manrope</span>
          </div>
          {SCALE.map((col, i) => (
            <div key={i}>
              {col.map((r) => (
                <div className="sr" key={r.h}>
                  <span className="s" style={r.style}>
                    {r.h}
                  </span>
                  <span className="f">
                    {r.font}
                    <small>{r.size}</small>
                  </span>
                  <span className="w">{r.weight}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="uik">
          <h3 className="sub">
            UI kit <small>Components</small>
          </h3>
          <p>
            To speed up development and keep one style, I built a UI kit of reusable components — tabs, buttons, inputs,
            radio cards, toggles, pagination, list and film cards.
          </p>
          <Zoom open={open} className="rv" shot={{ src: img("uikit"), alt: "Lumières UI kit components" }} />
        </div>
      </section>

      {/* 10 LOGO */}
      <section>
        <SectionHead num="10 — Logo" title="One" accent="golden È">
          “Lumières” is French for “lights” — and a nod to the Lumière brothers.
        </SectionHead>
        <div className="lgw rv">
          <Zoom open={open} shot={{ src: img("logo-grid"), alt: "Lumières logo on its construction grid" }} />
          <div className="lgspec">
            <div className="card">
              <span className="mono">Weight</span>
              <b>500</b>
            </div>
            <div className="card">
              <span className="mono">Letter spacing</span>
              <b>H</b>
            </div>
          </div>
        </div>
        <div className="lgcols">
          <div className="rv">
            <h4>The logo</h4>
            <p>
              A typographic wordmark in Playfair Display capitals, with a single <span className="g">gold italic È</span>{" "}
              as the main accent. The grave accent turns the name into the brand&apos;s visual signature.
            </p>
          </div>
          <div className="rv">
            <h4>Why this form</h4>
            <p>
              Restrained, editorial, confident. It references classic French cinema without obvious symbols like film
              reels or clapperboards. All the character is in the italic È — the rest stays calm and balanced.
            </p>
          </div>
          <div className="rv">
            <h4>The grid</h4>
            <p>
              Built on a grid with an even baseline. Spacing and the italic È are set in proportion — the logo is always
              rebuilt on the grid, never by eye.
            </p>
          </div>
        </div>
      </section>

      {/* 11 EVOLUTION */}
      <section>
        <SectionHead num="11 — Iterations" title="Interface" accent="evolution">
          The profile page — from the first concept to the final design.
        </SectionHead>
        <div className="evo rv">
          <div>
            <span className="mono">Before</span>
            <h4>Initial concept</h4>
            <p>Searching for an overall style direction. Testing the layout and content blocks.</p>
          </div>
          <Zoom open={open} shot={{ src: img("evo-before"), alt: "Initial profile concept" }} />
        </div>
        <div className="evo after rv">
          <div>
            <span className="mono">After</span>
            <h4>Final design</h4>
            <p>A complete design system, better responsiveness and user experience, and the final interface structure.</p>
          </div>
          <Zoom open={open} shot={{ src: img("evo-after"), alt: "Final profile design" }} />
        </div>
      </section>

      {/* 12 FINAL */}
      <section className="final">
        <SectionHead num="12 — Final design" title="Desktop" accent="& mobile">
          Films, reviews, lists, threads, profiles, search, sign-up — even a 404 page.
        </SectionHead>
        <div className="ftabs" role="tablist">
          {["Desktop", "Mobile"].map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={tab === i}
              className={tab === i ? "on" : undefined}
              onClick={() => setTab(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="fview rv">
          {FINAL.map((shot, i) => (
            <Zoom key={shot.src} open={open} shot={shot} className={tab === i ? "on" : ""} />
          ))}
        </div>
      </section>

      {/* 13 RESULTS */}
      <section>
        <SectionHead num="13 — Results" title="What was" accent="done">
          From research to a complete product. Diploma graded <b>100 / 100</b>.
        </SectionHead>
        <div className="rg">
          {RESULTS.map((r) => (
            <div className="rc card rv" key={r.title}>
              <div className="big">{r.big}</div>
              <p>
                <b>{r.title}</b>
                {r.text}
              </p>
            </div>
          ))}
        </div>
        <div className="me rv">
          <div className="av">
            <img src={img("author")} alt="Veronika Heina, illustrated avatar" />
            <b>Veronika Heina</b>
            <span className="mono">UX / UI designer</span>
          </div>
          <div>
            <span className="lbl mono">— Personal takeaways</span>
            <p>
              Every goal was met: I <b>researched the audience</b>, analysed competitors, created personas and empathy
              maps, and built the <b>information architecture and customer journey map</b>. On that basis I designed a{" "}
              <b>complete design system</b> and a modern responsive interface that meets real user needs — and gave
              Lumières a recognisable visual style.
            </p>
          </div>
        </div>
      </section>

      <div className="outro">
        <p className="q rv">The most valuable lesson: design from real user needs — not just visual ideas.</p>
      </div>

      <NextProject theme="lumieres" href="/kolyska" title="Kolyska" caption="02 — Brand concept & identity" />

      {lightbox && (
        <div className="lb" onClick={() => setLightbox(null)}>
          <img src={lightbox.src} alt={lightbox.alt} />
        </div>
      )}
    </div>
  );
}
