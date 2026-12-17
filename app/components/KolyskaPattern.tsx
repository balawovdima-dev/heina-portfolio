import Image from "next/image";
import SectionTitle from "./SectionTitle";

// Figma: "Frame 452" (193:655) — pattern. The cards are 2x Figma exports with
// their pink border and rounded corners baked in.

function PatternCard({ src, alt, aspect, className = "" }: { src: string; alt: string; aspect: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[20px] ${aspect} ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 590px, 100vw" className="object-cover" />
    </div>
  );
}

export default function KolyskaPattern() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 pb-[108px] leading-[normal] text-ink">
      <SectionTitle barWidth={269}>Pattern</SectionTitle>

      <div className="flex flex-col gap-8 px-6 lg:px-[120px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-[157px]">
          <p className="text-[16px] lg:w-[593px]">
            Hand-drawn by me — sewing tools, flowers and caring hands, everything a handmade toy
            starts with. It ties together the packaging, tags and posts.
          </p>
          <Image
            src="/images/kolyska-pattern-icons.svg"
            alt="Pattern motifs: needle and thread, flower, scissors, spool, buttons, caring hands"
            width={440}
            height={54.229}
            className="h-auto w-full max-w-[440px]"
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <PatternCard src="/images/kolyska-pattern-cream.png" alt="Pattern in olive on cream" aspect="aspect-[590/582]" />
          <div className="flex flex-col gap-3">
            {/* Pink card (193:736) with the transparent pattern export (193:738) on top. */}
            <PatternCard
              src="/images/kolyska-pattern-pink-overlay.png"
              alt="Pattern in olive on pink"
              aspect="aspect-[590/291]"
              className="bg-blush-accent"
            />
            <PatternCard src="/images/kolyska-pattern-olive.png" alt="Pattern in cream on olive" aspect="aspect-[590/279]" />
          </div>
        </div>
      </div>
    </section>
  );
}
