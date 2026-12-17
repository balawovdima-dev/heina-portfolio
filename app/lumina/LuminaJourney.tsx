"use client";

// "Page by page" — the ten-chapter carousel from the static lumina.html export.
// ← / → step one chapter; with a fine pointer, holding the mouse near either edge drifts
// the strip, and resting on a card glides it to the centre. Clicking a card opens the
// spread full size (Esc or click to close). Styles: ./lumina-journey.css.

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import "./lumina-journey.css";

const CHAPTERS: [title: string, text: string, img: string][] = [
  ["Born white", "Everyone in this world is born white and later finds a colour that shows who they are. Everyone except our hero. Friends whisper and tease — only his grandfather never judges him.", "p03"],
  ["The market", "A simple trip to the market turns into a nightmare: the whole square laughs at him. At home, Grandfather says the words the whole book stands on — it's not your colour that defines who you are.", "p04"],
  ["Setting off", "One quiet morning Grandfather is gone. Alone, with nobody to protect him, the hero decides not to wait for his colour any longer — he goes out to find it, and himself.", "p05"],
  ["The Golden Flower", "The brightest flower on the hill, admired by everyone. But behind the shine there is emptiness: it lives to please others and has forgotten who it is. Being admired is not the same as being happy.", "p06"],
  ["Quiet", "Quiet got his colour and thought that was the finish line. Now he just waits for the days to pass. The hero, who has no colour at all, is the one who gives him hope back.", "p07"],
  ["Dreamer", "Dreamer used to chase the stars, then settled because everyone around seemed satisfied. The hero reminds him: your needs don't have to match other people's — stop searching and you lose yourself.", "p08"],
  ["The different one", "A creature with a rare, beautiful colour hides because it is not like the others. The hero shares his own pain for the first time — and the creature starts to glow. Being different is a strength, not a curse.", "p10"],
  ["The Hermit", "In a house on the hill, an old hermit who reminds him of Grandfather gives the last answer: true colour is a reflection of your soul — listen to your heart. Grandfather's wisdom was with him all along.", "p11"],
  ["Coming home", "The square laughs at him again — but this time he isn't afraid. “I am here, and I deserve to be here.” His white light breaks into a whole spectrum, and even the Golden Flower admits it was wrong.", "p13"],
  ["A new day", "He paints, dances and touches the water — and his colours change with every feeling. He doesn't have one colour; he has all of them. The book ends with a simple thought: how important it is to be free.", "p15"],
];

const src = (p: string) => `/images/lumina-ch-${p}.jpg`;

/** Section heading (passed in, so the page keeps its own heading style) + the ←/→ buttons. */
export default function LuminaJourney({ heading }: { heading: ReactNode }) {
  const stripRef = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState<string | null>(null);
  // Read by the animation loop: no drifting while the lightbox is open.
  const lightboxOpen = useRef(false);
  useEffect(() => {
    lightboxOpen.current = full !== null;
  }, [full]);
  // Set by the effect: step to the previous / next chapter.
  const stepRef = useRef<(dir: 1 | -1) => void>(() => {});

  useEffect(() => {
    const J = stripRef.current;
    if (!J) return;
    const cards = [...J.querySelectorAll<HTMLElement>(".lj-ch")];
    const maxL = () => J.scrollWidth - J.clientWidth;
    const centerOf = (c: HTMLElement) =>
      Math.max(0, Math.min(maxL(), c.offsetLeft + c.offsetWidth / 2 - J.clientWidth / 2));
    const nearest = () => {
      const m = J.scrollLeft + J.clientWidth / 2;
      const d = (c: HTMLElement) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - m);
      return cards.reduce((b, c) => (d(c) < d(b) ? c : b));
    };

    const fine =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!fine) {
      // Touch / reduced motion: native snap scrolling, buttons step one card.
      const step = () => cards[0].offsetWidth + 28;
      stepRef.current = (dir) => J.scrollBy({ left: dir * step(), behavior: "smooth" });
      return;
    }

    // Fine pointer: edge drift + glide-to-centre, as in the export.
    J.style.scrollSnapType = "none";
    const EDGE = 0.88, MAX = 18, DWELL = 110;
    let u = 0, inside = false, v = 0, pos = J.scrollLeft;
    let target: number | null = null, hov: HTMLElement | null = null, hovT = 0, drifting = false;
    let mx = 0, my = 0, base: HTMLElement | null = null, raf = 0;

    const cardAt = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y);
      return el && J.contains(el) ? (el.closest(".lj-ch") as HTMLElement | null) : null;
    };
    const idx = () => cards.indexOf(nearest());
    stepRef.current = (dir) => {
      target = centerOf(cards[Math.max(0, Math.min(cards.length - 1, idx() + dir))]);
    };

    const onEnter = (e: MouseEvent) => { inside = true; pos = J.scrollLeft; mx = e.clientX; my = e.clientY; base = null; };
    const onLeave = () => { inside = false; hov = null; if (drifting) { drifting = false; target = centerOf(nearest()); } };
    const onMove = (e: MouseEvent) => {
      const r = J.getBoundingClientRect();
      u = ((e.clientX - r.left) / r.width) * 2 - 1;
      mx = e.clientX; my = e.clientY;
      const c = cardAt(mx, my);
      if (c && c !== base) { base = c; hov = c; hovT = performance.now(); }
    };
    J.addEventListener("mouseenter", onEnter);
    J.addEventListener("mouseleave", onLeave);
    J.addEventListener("mousemove", onMove);

    const tick = (now: number) => {
      const free = !lightboxOpen.current;
      if (inside && free && Math.abs(u) > EDGE) {
        const a = (Math.abs(u) - EDGE) / (1 - EDGE);
        const sp = Math.sign(u) * (0.35 + 0.65 * a) * MAX;
        v += (sp - v) * 0.08; drifting = true; target = null; hov = null;
      } else {
        v *= 0.82;
        if (drifting && Math.abs(v) < 1.5) { drifting = false; target = centerOf(nearest()); }
        if (!drifting && inside && free && hov && now - hovT > DWELL) {
          if (cardAt(mx, my) === hov) target = centerOf(hov);
          hov = null;
        }
      }
      const moving = Math.abs(v) > 0.05 || target !== null;
      if (Math.abs(v) > 0.05) { pos = Math.max(0, Math.min(maxL(), pos + v)); J.scrollLeft = pos; }
      else if (target !== null) {
        const d = target - pos; pos += d * 0.075;
        if (Math.abs(d) < 0.4) { pos = target; target = null; }
        J.scrollLeft = pos;
      } else pos = J.scrollLeft;
      if (moving && inside) base = cardAt(mx, my);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      J.removeEventListener("mouseenter", onEnter);
      J.removeEventListener("mouseleave", onLeave);
      J.removeEventListener("mousemove", onMove);
    };
  }, []);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [full]);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div className="lj-nav">
          <button type="button" aria-label="Previous chapter" onClick={() => stepRef.current(-1)}>
            ←
          </button>
          <button type="button" aria-label="Next chapter" onClick={() => stepRef.current(1)}>
            →
          </button>
        </div>
      </div>

      <div className="lj-strip" ref={stripRef}>
        {CHAPTERS.map(([title, text, img], i) => (
          <div
            key={img}
            className={`lj-ch${i === CHAPTERS.length - 1 ? " last" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={`Chapter ${i + 1}, ${title} — open the spread full size`}
            onClick={() => setFull(src(img))}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setFull(src(img)))}
          >
            <div className="r">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(img)} alt={`Chapter ${i + 1} spread: ${title}`} loading="lazy" />
            </div>
            <div className="meta">
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>

      {full && (
        <div className="lj-lb" onClick={() => setFull(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={full} alt="Chapter spread, full size" />
        </div>
      )}
    </>
  );
}
