import Collage, { type CollageItem } from "./Collage";
import SectionTitle from "./SectionTitle";

// Figma: "Frame 444" (193:629) — story cards (collage 1197×1843).

const img = (name: string) => `/images/kolyska-story-${name}.png`;

const items: CollageItem[] = [
  { src: img("friendship-collection"), alt: "Friendship collection: Buns, Milo and Pip", x: 1, y: 0, w: 1196, h: 653 },
  { src: img("buns-milo-window"), alt: "Buns and Milo on a sunny windowsill", x: 0, y: 667, w: 469, h: 445 },
  { src: img("plush-friends-linen"), alt: "Plush friends and their stories on linen", x: 486, y: 667, w: 711, h: 445 },
  { src: img("three-cards"), alt: "Three story cards on warm wood", x: 0, y: 1126, w: 1196, h: 717 },
];

export default function KolyskaStoryCards() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-9 pb-24 leading-[normal] text-ink">
      <SectionTitle barWidth={371}>Story cards</SectionTitle>
      <div className="flex flex-col gap-8 px-6 lg:pr-[123px] lg:pl-[120px]">
        <p className="max-w-[792px] text-[16px]">
          Kolyska toys come solo, in <strong className="font-semibold">duos</strong> and in{" "}
          <strong className="font-semibold">trios</strong> — because some friends just belong
          together. <br className="hidden lg:block" />
          Each set gets its own <strong className="font-semibold">story card</strong>: one
          character, a pair of best friends, or the whole little group.
        </p>
        <Collage width={1197} height={1843} items={items} />
      </div>
    </section>
  );
}
