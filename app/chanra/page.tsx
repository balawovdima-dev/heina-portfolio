import type { Metadata } from "next";
import Image from "next/image";
import Collage, { type CollageItem } from "../components/Collage";
import CroppedImage, { type Crop } from "../components/CroppedImage";
import { CaseHeader, NextProject } from "../components/case/CaseChrome";
import { ChanraIllustrationMarquee, ChanraMenuDeck } from "../components/ChanraMenu";

// Figma: "chanra" frame (88:1819), 1440 wide on black.

export const metadata: Metadata = {
  title: "Chanra",
  description: "A bar where every cocktail is linked to a crystal and a moon phase — concept, menus and illustrations.",
};

const img = (name: string) => `/images/chanra-${name}`;

// Content column: 120px in from the left, 1202px wide (ends 118px from the right).
const column = "mx-auto w-full max-w-[1440px] px-6 lg:pr-[118px] lg:pl-[120px]";

// Section heading as in the chanra.html export: gold numbered kicker, big Oswald
// title on a violet bar that runs in from the left edge, intro on the right.
function Title({ num, intro, children }: { num: string; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={`${column} ch-sh`}>
      <div>
        <div className="num ch-mono">{num}</div>
        <h2 className="ch-osw">
          <span className="ch-hl">{children}</span>
        </h2>
      </div>
      {intro && <p>{intro}</p>}
    </div>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <h3 className="font-serif text-[30px] text-chanra-gold italic md:text-[36px]">{children}</h3>;
}

// "Frame 390" — the three ordering steps.
const steps: { title: string; text: string; src: string; alt: string; crop: Crop; ratio: string }[] = [
  {
    title: "Discover the crystals",
    text: "The leaflet tells what each crystal means and which moon it belongs to.",
    src: img("step-discover.png"),
    alt: "The open Chanra leaflet on a bar counter next to a pink cocktail",
    crop: { left: "-7.67%", top: "0%", width: "107.69%", height: "104.86%" },
    ratio: "aspect-[371/475]",
  },
  {
    title: "Choose yours",
    text: "The one that fits your mood, your intention or tonight's moon.",
    src: img("step-choose.png"),
    alt: "All eight crystal menus laid out on a dark table",
    crop: { left: "-1.37%", top: "0%", width: "102.74%", height: "100%" },
    ratio: "aspect-[370/475]",
  },
  {
    title: "Taste its energy",
    text: "Four cocktails with flavours matched to its properties.",
    src: img("step-taste.png"),
    alt: "The Labradorite menu by candlelight with a cocktail beside it",
    crop: { left: "-0.4%", top: "0%", width: "102.83%", height: "100%" },
    ratio: "aspect-[371/476]",
  },
];

// "Frame 414" — one crystal per moon phase. Width is each column's Figma width;
// icon sizes come from the exported SVGs.
const crystals = [
  { name: "Labradorite", phase: "New moon", property: "Intuition", color: "#b1c7b0", icon: "labradorite", iw: 107, ih: 107, w: 121 },
  { name: "Rose Quartz", phase: "Waxing crescent", property: "Love", color: "#f7d7dc", icon: "rose-quartz", iw: 111, ih: 107, w: 132 },
  { name: "Carnelian", phase: "First quarter", property: "Courage", color: "#e35050", icon: "carnelian", iw: 115, ih: 108, w: 121 },
  { name: "Citrine", phase: "Waxing gibbous", property: "Joy", color: "#fff69f", icon: "citrine", iw: 109, ih: 108, w: 122 },
  { name: "Moonstone", phase: "Full moon", property: "Balance", color: "#abd3ec", icon: "moonstone", iw: 107, ih: 107, w: 121 },
  { name: "Smoky Quartz", phase: "Waning gibbous", property: "Grounding", color: "#916e45", icon: "smoky-quartz", iw: 107, ih: 107, w: 121 },
  { name: "Amethyst", phase: "Last quarter", property: "Calm", color: "#dfb7f9", icon: "amethyst", iw: 112, ih: 108, w: 127 },
  // The sodalite icon is the rose-quartz shape mirrored (flipped in Figma).
  { name: "Sodalite", phase: "Waning crescent", property: "Clarity", color: "#1875d3", icon: "sodalite", iw: 120, ih: 107, w: 127, mirrored: true },
];

// "Frame 427" — anatomy of a menu.
const anatomy = [
  { title: "Crystal shape", text: "An elongated hexagon cut like a crystal. It stands on the table on its own." },
  { title: "Sun & moon phases", text: "The Chanra sun and the moon cycle — the mark of the bar on every menu." },
  { title: "Four cocktails", text: "Each with ingredients and flavours matched to the crystal." },
  { title: "Glowing name", text: "Neon-like lettering in the crystal's own colour." },
  { title: "Illustration", text: "A figure between two open hands — the crystal's mood." },
];

// "Group 2240" + the last three photos, origin x 116, y 5797.
const finalLook: CollageItem[] = [
  { src: img("final-display.png"), alt: "The leaflet, the slipcase and the menus displayed on stone plinths", x: 0, y: 0, w: 701, h: 826, crop: { left: "0%", top: "0%", width: "100.01%", height: "106.05%" } },
  { src: img("final-amethyst.png"), alt: "The Amethyst menu on dark marble", x: 719, y: 0, w: 461, h: 554, crop: { left: "-11.64%", top: "-12.86%", width: "120.1%", height: "124.96%" } },
  { src: img("final-candlelight.png"), alt: "The Rose Quartz and Moonstone menus by candlelight", x: 719, y: 565, w: 458, h: 261, crop: { left: "-1.43%", top: "-88.03%", width: "101.47%", height: "222.62%" } },
  { src: img("final-row.png"), alt: "Four menus standing in a row on a reflective table", x: 0, y: 845, w: 595, h: 630, crop: { left: "-0.03%", top: "-12.7%", width: "100.07%", height: "118.1%" } },
  { src: img("final-fabric.png"), alt: "The Labradorite and Amethyst menus on dark velvet", x: 639, y: 845, w: 538, h: 630, crop: { left: "0%", top: "-0.03%", width: "100%", height: "106.71%" } },
  { src: img("final-tops.png"), alt: "Tops of the Amethyst and Citrine menus", x: 0, y: 1486, w: 772, h: 247, crop: { left: "0%", top: "-76.16%", width: "100%", height: "390.35%" } },
  { src: img("leaflet.png"), alt: "The open leaflet with a cocktail", x: 0, y: 1744, w: 773, h: 630, crop: { left: "-6.86%", top: "-11.2%", width: "112.08%", height: "171.64%" } },
  { src: img("slipcase.png"), alt: "The pentagon slipcase holding the menus", x: 784, y: 1486, w: 393, h: 888, crop: { left: "-39.94%", top: "-0.02%", width: "181.1%", height: "100.03%" } },
];

export default function ChanraPage() {
  return (
    <main className="flex flex-1 flex-col overflow-x-clip bg-black leading-[normal] text-lumina-text">
      <CaseHeader theme="chanra" />
      <h1 className="sr-only">Chanra</h1>

      {/* Hero — "chanra_01" (1460×1095 at -20,-119) under a fade to black; the
          image ends at y 976 and the first title starts at 935. */}
      <div className="relative mx-auto aspect-[1440/976] w-full max-w-[1440px] overflow-hidden">
        <Image
          src={img("hero.png")}
          alt="The Chanra mark: a sun with a face between two crescent moons, surrounded by line-drawn crystals and stars"
          width={2268}
          height={1701}
          priority
          sizes="(min-width: 1440px) 1460px, 101vw"
          className="absolute top-[-12.19%] left-[-1.39%] h-[112.19%] w-[101.39%] max-w-none"
        />
        <div
          aria-hidden
          className="absolute top-[58.4%] left-0 h-[68.03%] w-full"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.47) 11.058%, rgba(0,0,0,0.75) 22.115%, rgba(0,0,0,0.885) 32.692%, #000 39.904%, rgba(0,0,0,0.99) 50.962%, #000 100%)",
          }}
        />
      </div>

      {/* The bar idea */}
      <section className="relative -mt-[min(2.85vw,41px)] flex flex-col gap-16">
        <Title num="01 — My concept">The bar idea</Title>
        <div className={`${column} flex flex-col gap-[72px]`}>
          <div className="flex flex-col gap-14">
            <div className="flex flex-col gap-6">
              <Kicker>Pick a crystal. Get your cocktail.</Kicker>
              <p className="text-[20px] leading-[1.503] tracking-[1px]">
                I came up with Chanra — a bar where every cocktail is linked to a crystal and a moon phase. Instead
                of reading a long list, guests pick a crystal by their mood or by tonight&apos;s moon, and get a
                drink made for it. Ordering becomes a small ritual — and the menu is the centre of it.
              </p>
            </div>
            <ol className="grid gap-10 md:grid-cols-3 md:gap-[45px]">
              {steps.map(({ title, text, src, alt, crop, ratio }) => (
                <li key={title} className="flex flex-col gap-6">
                  <CroppedImage
                    src={src}
                    alt={alt}
                    crop={crop}
                    sizes="(min-width: 1440px) 400px, (min-width: 768px) 30vw, 100vw"
                    className={`${ratio} w-full rounded-[20px]`}
                  />
                  <div className="flex flex-col gap-4">
                    <h4 className="font-serif text-[28px] text-lumina-light">{title}</h4>
                    <p className="text-[18px] leading-[1.503] tracking-[0.9px]">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-[54px]">
            <div className="flex flex-col gap-6">
              <Kicker>The system behind it</Kicker>
              <p className="text-[18px] leading-[1.503] tracking-[0.9px]">
                Eight crystals follow the eight phases of the moon.
                <br />
                Each has its own colour, its own property — and a flavour to match.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 lg:flex lg:items-start lg:justify-between">
              {crystals.map(({ name, phase, property, color, icon, iw, ih, w, mirrored }) => (
                <li
                  key={name}
                  className="mx-auto flex w-full max-w-(--w) flex-col items-center gap-8 lg:mx-0 lg:w-(--w)"
                  style={{ "--w": `${w}px` } as React.CSSProperties}
                >
                  <Image
                    src={img(`crystal-${icon}.svg`)}
                    alt=""
                    width={iw}
                    height={ih}
                    className={`shrink-0 ${mirrored ? "-scale-x-100 self-end" : ""}`}
                  />
                  <div className="flex w-full flex-col items-center gap-6">
                    <div className="flex flex-col items-center gap-1 text-center">
                      <p className="font-display text-[18px] text-lumina-light uppercase">{name}</p>
                      <p className="font-mono text-[14px] font-medium text-chanra-mist lowercase">{phase}</p>
                    </div>
                    <p
                      className="w-full rounded-[20px] border px-4 py-1 text-center font-mono text-[16px] uppercase"
                      style={{ borderColor: color, color }}
                    >
                      {property}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The menu */}
      <section className="mt-40 flex flex-col">
        <Title
          num="03 — Menu design"
          intro={
            <>
              One shape and one layout for all eight menus —{" "}
              <em>only the colour, the drinks and the illustration change.</em> Like a tarot deck: every card is
              different, but they clearly belong together.
            </>
          }
        >
          The menu
        </Title>
        {/* Interactive deck: hover a card to meet the crystal, click for front & back. */}
        <ChanraMenuDeck />
        <ol className={`${column} mt-[82px] grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:flex lg:justify-between`}>
          {anatomy.map(({ title, text }, i) => (
            <li key={title} className="relative flex flex-col gap-2 pl-3 lg:w-[213px] lg:pl-0">
              {/* Lines 9/11/12/13: 194px hairlines, 12px left of each column. */}
              <Image
                src={img(i === 0 ? "line-1.svg" : i === 3 ? "line-3.svg" : "line-2.svg")}
                alt=""
                width={194}
                height={0.5}
                className="absolute top-[194px] left-0 origin-top-left -rotate-90 lg:-left-3"
              />
              <p className="font-mono text-[20px] font-medium text-chanra-lilac">{String(i + 1).padStart(2, "0")}</p>
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-[24px] text-lumina-light uppercase">{title}</h3>
                <p className="text-[18px] leading-[1.503] tracking-[0.9px]">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Illustrations */}
      <section className="mt-[113px] flex flex-col">
        <Title
          num="04 — Illustration"
          intro={
            <>
              The back of each menu is a full illustration. <em>Eight figures, eight moods</em> — in fine glowing
              lines with stars, moons and crystals.
            </>
          }
        >
          Illustrations
        </Title>
        <ChanraIllustrationMarquee />
      </section>

      {/* Slipcase & leaflet */}
      <section className="mt-[113px] flex flex-col">
        <Title
          num="05 — Packaging & print"
          intro={
            <>
              A <em>pentagon-shaped slipcase</em> holds all eight menus — their coloured tops peek out like a
              rainbow. A <em>bi-fold leaflet</em> explains the crystals and how to choose.
            </>
          }
        >
          Slipcase &amp; leaflet
        </Title>
        <div className="mx-auto mt-[45px] flex w-full max-w-[1440px] flex-col gap-[45px] px-6 lg:pr-[120px] lg:pl-[116px]">
          <div className="grid gap-4 md:grid-cols-[594fr_591fr] md:gap-[19px]">
            <div className="relative aspect-[594/742]">
              <Image
                src={img("slipcase.png")}
                alt="The pentagon slipcase with the menus' coloured tops peeking out"
                fill
                sizes="(min-width: 1440px) 594px, (min-width: 768px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
            <CroppedImage
              src={img("leaflet.png")}
              alt="The open bi-fold leaflet with a cocktail"
              crop={{ left: "-6.86%", top: "-0.98%", width: "112.08%", height: "111.47%" }}
              sizes="(min-width: 1440px) 662px, (min-width: 768px) 46vw, 112vw"
              className="aspect-[591/742]"
            />
          </div>
        </div>
      </section>

      {/* Final look — frame ends 404px below the last photo. */}
      <section className="mt-[113px] flex flex-col">
        <Title num="06 — Final look">Final look</Title>
        <div className="mx-auto mt-[59px] w-full max-w-[1440px] px-6 lg:pr-[144px] lg:pl-[116px]">
          <Collage width={1180} height={2374} items={finalLook} />
        </div>
      </section>

      <NextProject theme="chanra" href="/lumina" title="Lumina" caption="04 — Author & illustrator" />
    </main>
  );
}
