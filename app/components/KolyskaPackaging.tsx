import Collage, { type CollageItem } from "./Collage";
import SectionTitle from "./SectionTitle";

// Figma: "Group 2240" (193:615) — packaging & print collage (1203×1575).

const img = (name: string) => `/images/kolyska-packaging-${name}.png`;

const items: CollageItem[] = [
  { src: img("buns-story"), alt: "Buns the bunny with its story card", x: 0, y: 0, w: 791, h: 445 },
  { src: img("cotton-pouch"), alt: "KOLYSKA cotton pouch by the window", x: 810, y: 0, w: 387, h: 484 },
  { src: img("kraft-tag"), alt: "KOLYSKA kraft tag on linen", x: 0, y: 467, w: 282, h: 341 },
  { src: img("cards-shelf"), alt: "Buns story cards on a shelf", x: 303, y: 467, w: 488, h: 639 },
  { src: img("business-cards"), alt: "KOLYSKA business cards", x: 816, y: 500, w: 387, h: 352 },
  { src: img("embroidered-case"), alt: "Textured KOLYSKA case with embroidery", x: 0, y: 824, w: 282, h: 282 },
  { src: img("pouch-basket"), alt: "Patterned KOLYSKA pouch in a basket", x: 810, y: 865, w: 393, h: 403 },
  { src: img("pouch-windowsill"), alt: "Patterned KOLYSKA pouch on a sunny windowsill", x: 0, y: 1128, w: 794, h: 447 },
  { src: img("fabric-closeup"), alt: "Close-up of the printed pattern fabric", x: 813, y: 1279, w: 387, h: 296 },
];

export default function KolyskaPackaging() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 pb-24 leading-[normal] text-ink">
      <SectionTitle barWidth={472}>Packaging &amp; print</SectionTitle>
      <div className="px-6 lg:pr-[117px] lg:pl-[120px]">
        <Collage width={1203} height={1575} items={items} />
      </div>
    </section>
  );
}
