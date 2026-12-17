import type { Metadata } from "next";
import Image from "next/image";
import Collage, { type CollageItem } from "../components/Collage";
import CroppedImage from "../components/CroppedImage";
import { luminaFonts } from "./fonts";
import LuminaJourney from "./LuminaJourney";
import { CaseHeader, NextProject } from "../components/case/CaseChrome";

// Figma: "lumina" frame (119:2109), 1440 wide on black.

export const metadata: Metadata = {
  title: "Lumina",
  description: "A fairy tale about finding your own light — written, illustrated and designed by me.",
};

const fraunces = { fontVariationSettings: '"SOFT" 0, "WONK" 1' };

const stats = [
  { value: "10", label: "chapters" },
  { value: "28", label: "pages" },
  { value: "1", label: "little hero" },
  { value: "3", label: "roles — author, illustrator, designer" },
];

const spread = (name: string) => `/images/lumina-spread-${name}.png`;

// "Group 2241" (138:80), 1193×797 — 3x exports of each cropped layer.
const drawnWithLight: CollageItem[] = [
  { src: spread("12-wide"), alt: "Glowing line drawing of a cosy room with an armchair and fireplace", x: 0, y: 0, w: 752, h: 359 },
  { src: spread("16"), alt: "Glowing mushrooms and butterflies in the forest", x: 760, y: 0, w: 433, h: 432 },
  { src: spread("10"), alt: "Detail of a glowing plant", x: 0, y: 374, w: 192, h: 281 },
  { src: spread("08"), alt: "Glowing clouds and a small creature", x: 203, y: 374, w: 546, h: 144 },
  { src: spread("09"), alt: "Glowing trees and a fence at night", x: 203, y: 526, w: 546, h: 270 },
  { src: spread("12-tall"), alt: "Glowing cottage with a thatched roof", x: 757, y: 440, w: 433, h: 357 },
  { src: spread("07"), alt: "Detail of a glowing figure", x: 0, y: 663, w: 192, h: 133 },
];

const glance = [1, 2, 3, 4, 5].map((n) => `/images/lumina-glance-${n}.png`);
const glanceSize = [
  [3567, 2028],
  [3570, 2046],
  [3579, 2211],
  [3576, 2292],
  [3579, 2259],
];

function ChapterHeading({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: React.ReactNode }) {
  return (
    <div className="flex max-w-[897px] flex-col gap-4">
      <p className="font-quicksand text-[16px] font-bold text-lumina-muted uppercase">{kicker}</p>
      <div className="flex flex-col gap-6 text-lumina-light">
        <h2 className="font-comfortaa text-[40px] tracking-[1.92px] md:text-[64px]">{title}</h2>
        <p className="font-fraunces text-[26px] font-light tracking-[1.08px] italic md:text-[36px]" style={fraunces}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function Aside({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <div className="border-l border-[rgba(174,174,174,0.45)] py-1 pr-2.5 pl-4">
      <div
        className={`flex max-w-[432px] flex-col gap-[1.3218em] text-[20px] leading-[1.3218] ${muted ? "text-lumina-soft" : "text-lumina-text"}`}
      >
        {children}
      </div>
    </div>
  );
}

export default function LuminaPage() {
  return (
    <main className={`${luminaFonts} flex flex-1 flex-col bg-black font-questrial leading-[normal] text-lumina-text`}>
      <CaseHeader theme="lumina" />
      {/* Hero — "Frame 448" (131:37) */}
      <section className="flex flex-col items-center gap-12 pt-[75px]">
        <div className="flex w-full max-w-[1200px] flex-col items-center gap-12 px-6 lg:px-0">
          <div className="flex w-full max-w-[985px] flex-col items-center gap-16">
            <div className="flex max-w-[581px] flex-col items-center gap-2 text-center">
              <h1 className="font-comfortaa text-[58px] font-light tracking-[1.74px] text-lumina-light uppercase">
                Lumina
              </h1>
              <p className="text-[20px] leading-[1.3218]">
                A fairy tale about finding your own light — written, illustrated and designed by me.
              </p>
            </div>
            {/* The export includes the drop shadow: 1003×418 around a 985×400 frame. */}
            <div className="relative aspect-[985/400] w-full">
              <Image
                src="/images/lumina-hero-spread.png"
                alt="Lumina book spread: the glowing little hero under a lumina title, and a forest of butterflies"
                width={3009}
                height={1254}
                priority
                sizes="(min-width: 1024px) 1003px, 100vw"
                className="absolute top-[-1.25%] left-[-0.91%] h-[104.5%] w-[101.83%] max-w-none"
              />
            </div>
          </div>

          <dl className="grid w-full grid-cols-2 gap-8 uppercase md:flex md:items-center md:justify-between">
            {stats.map(({ value, label }, i) => (
              // The last stat has no fixed height in Figma, so it centres in the row.
              <div key={label} className={`flex flex-col gap-1 ${i < stats.length - 1 ? "md:h-[112px]" : ""}`}>
                <dt className="font-comfortaa text-[32px] font-light tracking-[0.96px] text-lumina-light">{value}</dt>
                <dd className="max-w-[258px] font-quicksand text-[20px] font-bold text-lumina-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <hr className="h-[0.4px] w-full border-0 bg-white/80 shadow-[0_0_8px_1px_rgba(255,255,255,0.75),0_0_24px_3px_rgba(255,255,255,0.3)]" />
      </section>

      {/* Story — "Frame 450" (138:82) */}
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-24 px-6 pt-24 lg:px-0">
        <section className="flex flex-col gap-10">
          <ChapterHeading
            kicker="01 — The story"
            title="My story"
            subtitle={
              <>
                A children&apos;s book about a little white creature who never gets a colour —
                <span className="font-normal"> and finds his own light.</span>
              </>
            }
          />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-0">
            <div className="lg:w-[449px] lg:shrink-0">
              <Aside>
                <p>
                  Lumina is a book about being different and accepting yourself. In a world where
                  everyone gets a colour, one little hero stays white — and everyone laughs at him.
                </p>
                <p>
                  He sets off to find his colour and meets others who have one but aren&apos;t happy. In
                  the end he understands that colour grows from within — and his light becomes a whole
                  rainbow.
                </p>
              </Aside>
            </div>
            <CroppedImage
              src={spread("12-full")}
              alt="Glowing line drawing of a cosy room and a cottage door"
              crop={{ left: "-44.31%", top: "-90.62%", width: "155.73%", height: "189.41%" }}
              sizes="(min-width: 1024px) 1170px, 160vw"
              className="aspect-[751/247] w-full lg:w-[751px] lg:shrink-0"
            />
          </div>
        </section>

        <section className="flex flex-col">
          <LuminaJourney
            heading={
              <div className="flex flex-col gap-10">
                <ChapterHeading
                  kicker="02 — The journey"
                  title="Page by page"
                  subtitle="Each chapter is one meeting and one lesson about being yourself."
                />
                <Aside muted>
                  <p>
                    Living for others, stopping at the goal, settling, hiding. Chapter by chapter, the hero
                    helps them — and finds himself.
                  </p>
                </Aside>
              </div>
            }
          />
        </section>

        <section className="flex flex-col gap-12">
          <div className="flex flex-col gap-10">
            {/* Kicker says "02" in Figma too. */}
            <ChapterHeading
              kicker="02 — The journey"
              title="Drawn with light"
              subtitle="I drew the whole book in glowing white lines — the colour of the hero himself."
            />
            <Aside muted>
              <p>
                Every scene is built from one monoline stroke with a soft outer glow, on a deep black
                background scattered with stars. The palette is strictly greyscale, so readers see the
                world the way the hero does — and the colours of the story appear only in their
                imagination.
              </p>
            </Aside>
          </div>
          <div className="lg:pr-[7px]">
            <Collage width={1193} height={797} items={drawnWithLight} />
          </div>
        </section>
      </div>

      {/* "Take a glance" (187:209 + mockups 187:210–214) */}
      <section className="mx-auto flex w-full max-w-[1200px] flex-col gap-[38px] px-6 pt-[87px] lg:px-0">
        <h2 className="font-comfortaa text-[40px] tracking-[1.92px] text-lumina-light md:text-[64px]">Take a glance</h2>
        <div className="flex flex-col">
          {glance.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`Lumina book mockup ${i + 1}`}
              width={glanceSize[i][0]}
              height={glanceSize[i][1]}
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="h-auto w-full"
            />
          ))}
        </div>
      </section>

      <NextProject theme="lumina" href="/#social" kicker="Next" title="Social & motion" caption="Content creation" />
    </main>
  );
}
