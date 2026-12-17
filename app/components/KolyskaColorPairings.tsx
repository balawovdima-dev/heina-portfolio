import Image from "next/image";
import SwatchCard from "./SwatchCard";

// Figma: "Frame 427" (193:398) — colour pairings. The logos on the olive,
// brown and pink cards are separate layers on top (193:512, 193:540, 193:484).

const pairings = [
  {
    title: "Cream on olive",
    text: "The main combination — logo and text on paper and cotton.",
    color: "#283517",
    gap: "gap-4",
    logo: { src: "/images/kolyska-pairing-cream.svg", width: 196.105, height: 121 },
  },
  {
    title: "Olive on cream",
    text: "The main combination — logo, text and labels on paper and cotton.",
    color: "#FEFADF",
    gap: "gap-4",
    logo: { src: "/images/kolyska-pairing-olive-on-cream.svg", width: 196.712, height: 121.376 },
  },
  {
    title: "Cream on brown",
    text: "Warm and natural — kraft tags, care info and cosy details.",
    color: "#442D20",
    gap: "gap-[15px]",
    logo: { src: "/images/kolyska-pairing-cream.svg", width: 196.105, height: 121 },
  },
  {
    title: "Olive on pink",
    text: "Soft and tender — story cards, small stickers and gentle highlights.",
    color: "#EDC6CA",
    gap: "gap-[15px]",
    logo: { src: "/images/kolyska-pairing-olive-on-pink.svg", width: 196.105, height: 121 },
  },
];

export default function KolyskaColorPairings() {
  return (
    <section className="mx-auto w-full max-w-[1440px] pb-[109px] leading-[normal] text-ink">
      <ul className="grid gap-12 px-6 sm:grid-cols-2 lg:flex lg:items-end lg:justify-between lg:gap-0 lg:px-[120px]">
        {pairings.map(({ title, text, color, gap, logo }) => (
          <li key={title} className="lg:w-[277px]">
            <SwatchCard title={title} text={text} color={color} gap={gap}>
              <Image src={logo.src} alt="" width={logo.width} height={logo.height} />
            </SwatchCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
