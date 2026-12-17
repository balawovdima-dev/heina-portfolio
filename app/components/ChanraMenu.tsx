"use client";

// Chanra menu deck (fanned cards → front/back lightbox) and the illustration
// marquee, ported from the static chanra.html export. Styles: ./chanra-menu.css.

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import "./chanra-menu.css";

type Crystal = { name: string; phase: string; property: string; color: string; id: string; flavour: string };

const CRYSTALS: Crystal[] = [
  { name: "Labradorite", phase: "New moon", property: "Intuition", color: "#B9D0B8", id: "labradorite", flavour: "Mystic berries" },
  { name: "Rose Quartz", phase: "Waxing crescent", property: "Love", color: "#F2B8C0", id: "rose-quartz", flavour: "Soft pink fruit" },
  { name: "Carnelian", phase: "First quarter", property: "Courage", color: "#EF5454", id: "carnelian", flavour: "Fiery & spicy" },
  { name: "Citrine", phase: "Waxing gibbous", property: "Joy", color: "#E9C861", id: "citrine", flavour: "Sunny citrus" },
  { name: "Moonstone", phase: "Full moon", property: "Balance", color: "#B2DCF6", id: "moonstone", flavour: "Light & floral" },
  { name: "Smoky Quartz", phase: "Waning gibbous", property: "Grounding", color: "#D9A066", id: "smoky-quartz", flavour: "Smoky & warm" },
  { name: "Amethyst", phase: "Last quarter", property: "Calm", color: "#C9A3E6", id: "amethyst", flavour: "Violet & lavender" },
  { name: "Sodalite", phase: "Waning crescent", property: "Clarity", color: "#3B8BE6", id: "sodalite", flavour: "Fresh & clear" },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const card = (side: "front" | "back", id: string) => `/images/chanra-menu-${side}-${id}.webp`;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

export function ChanraMenuDeck() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const c = open === null ? null : CRYSTALS[open];

  return (
    <div className="ch-deck-wrap">
      <div className="ch-hand">
        {CRYSTALS.map((cr, i) => (
          <figure
            key={cr.id}
            style={vars({ "--c": cr.color, "--i": i - 3.5 })}
            role="button"
            tabIndex={0}
            aria-label={`${cr.name} menu — open front and back`}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(i))}
          >
            <div className="ch-tip">
              <b className="ch-osw">{cr.name}</b>
              <span className="ch-mono">
                {cr.property} · {cr.phase}
              </span>
            </div>
            <div className="ch-tarot">
              <span className="rn">{ROMAN[i]}</span>
              <img src={card("front", cr.id)} alt={`${cr.name} menu`} loading="lazy" />
            </div>
          </figure>
        ))}
      </div>
      <p className="ch-hint ch-mono">Hover a card to meet the crystal · click to see the front and back</p>

      {c && open !== null && (
        <div
          className="ch-lb ch-deck-wrap"
          style={vars({ "--c": c.color })}
          role="dialog"
          aria-modal="true"
          aria-label={`${c.name} menu`}
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        >
          <button type="button" className="x ch-mono" aria-label="Close" onClick={() => setOpen(null)}>
            Close ✕
          </button>
          <div className="ch-lbin">
            <img src={card("front", c.id)} alt={`${c.name} menu, front`} />
            <img src={card("back", c.id)} alt={`${c.name} menu, back`} />
            <div className="ch-lbt">
              <span className="ch-mono">
                {ROMAN[open]} · {c.phase}
              </span>
              <b className="ch-osw">{c.name}</b>
              <em className="ch-ser">
                {c.property} — {c.flavour}
              </em>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Endless strip of every menu's front and back; pauses on hover. */
export function ChanraIllustrationMarquee() {
  const row = CRYSTALS.flatMap((cr) => [
    { src: card("front", cr.id), alt: `${cr.name} menu, front`, c: cr.color },
    { src: card("back", cr.id), alt: `${cr.name} menu, back — illustration`, c: cr.color },
  ]);
  return (
    <div className="ch-marq">
      <div className="track">
        {[...row, ...row].map((s, i) => (
          <figure key={i} style={vars({ "--c": s.c })} aria-hidden={i >= row.length || undefined}>
            <img src={s.src} alt={i >= row.length ? "" : s.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </div>
  );
}
