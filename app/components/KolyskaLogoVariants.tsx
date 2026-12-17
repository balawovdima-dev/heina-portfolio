import Image from "next/image";

// Figma: "Frame 412" (193:270) — logo variants grid. The Horizontal and
// Compact logos are separate layers on top of their cards (193:584, 193:568).

type Art = { src: string; width: number; height: number };

type Variant = {
  title: string;
  usage: string;
  art: Art[];
  /** gap between multiple art pieces (px) */
  gap?: string;
  /** offset of the art from the top of the 255px card, as in Figma */
  pt: string;
  /** column width on desktop, as in Figma */
  width: string;
};

const img = (name: string, width: number, height: number): Art => ({
  src: `/images/kolyska-${name}.svg`,
  width,
  height,
});

const rows: Variant[][] = [
  [
    {
      title: "Primary",
      usage: "Packaging, tags, hero moments",
      art: [img("variant-primary", 259.246, 162.922)],
      pt: "pt-[38px]",
      width: "lg:w-[352px]",
    },
    {
      title: "Horizontal",
      usage: "Website header, business card",
      art: [
        img("variant-horizontal-mark", 68.9575, 46.4287),
        img("variant-horizontal-wordmark", 202.508, 30.8462),
      ],
      gap: "gap-[13px]",
      pt: "pt-[109px]",
      width: "lg:w-[374px]",
    },
    {
      title: "Compact",
      usage: "Story cards, labels",
      art: [
        img("variant-compact-rabbit", 37.1907, 53.5842),
        img("variant-wordmark", 209.784, 31.9548),
      ],
      gap: "gap-[17px]",
      pt: "pt-[109px]",
      width: "lg:w-[372px]",
    },
  ],
  [
    {
      title: "Emblem",
      usage: "Stickers, stamps, patterns",
      art: [img("variant-emblem", 258.49, 177.814)],
      pt: "pt-[39px]",
      width: "lg:w-[374px]",
    },
    {
      title: "Icon",
      usage: "Avatar, favicon, highlights",
      art: [img("variant-icon", 96.4384, 141.518)],
      pt: "pt-[49px]",
      width: "lg:w-[374px]",
    },
    {
      title: "Wordmark",
      usage: "Sewn-on label, small text",
      art: [img("variant-wordmark", 209.784, 31.9548)],
      pt: "pt-[111px]",
      width: "lg:w-[372px]",
    },
  ],
];

const rowGap = ["lg:gap-[52px]", "lg:gap-[41px]"];

export default function KolyskaLogoVariants() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-6 pb-24 leading-[normal] text-ink lg:px-[120px]">
      {rows.map((row, i) => (
        <div key={i} className={`flex flex-col gap-12 lg:flex-row ${rowGap[i]}`}>
          {row.map(({ title, usage, art, gap, pt, width }) => (
            <div key={title} className={`flex w-full flex-col gap-6 lg:shrink-0 ${width}`}>
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-[36px] text-black italic">{title}</h3>
                <p className="text-[16px]">{usage}</p>
              </div>
              <div
                className={`flex h-[255px] items-start justify-center rounded-[10px] border border-ink ${pt}`}
              >
                <div className={`flex items-center ${gap ?? ""}`}>
                  {art.map(({ src, width, height }) => (
                    <Image key={src} src={src} alt="" width={width} height={height} className="shrink-0" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
