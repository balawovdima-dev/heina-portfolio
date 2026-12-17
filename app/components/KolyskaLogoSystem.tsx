import Image from "next/image";
import SectionTitle from "./SectionTitle";

// Figma: "Frame 395" (193:183) — Logo system: spacing diagram + anatomy list.

const anatomy = [
  {
    title: "Rabbit",
    text: "The heart of the brand — soft, curious, a little shy.",
    src: "/images/kolyska-rabbit.svg",
    width: 74.9999,
    height: 108.059,
    gap: "gap-[55px]",
    rowWidth: "lg:w-[459px]",
  },
  {
    title: "Flowers & pink arch",
    text: "Nature stands for eco-friendly, organic toys. The arch is a cradle — a safe little world.",
    src: "/images/kolyska-flowers-arch.svg",
    width: 126.483,
    height: 85.4583,
    gap: "gap-[28px]",
    rowWidth: "lg:w-[483px]",
  },
  {
    title: "Wordmark",
    text: "Hand-made letters with a naive, warm rhythm.",
    src: "/images/kolyska-wordmark.svg",
    width: 130.11,
    height: 19.819,
    gap: "gap-[30px]",
    rowWidth: "lg:w-full",
  },
];

export default function KolyskaLogoSystem() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 pb-24 leading-[normal] text-ink">
      <SectionTitle barWidth={363}>Logo system</SectionTitle>

      <div className="flex flex-col gap-20 px-6 lg:flex-row lg:justify-between lg:gap-10 lg:px-[120px]">
        {/* Spacing */}
        <div className="flex w-full max-w-[516px] flex-col gap-12">
          <h3 className="font-serif text-[36px] text-black italic">Spacing</h3>
          <div className="flex flex-col gap-4">
            <p className="flex items-start gap-2 font-display text-[24px] font-light uppercase">
              <span>H =</span>
              <Image src="/images/kolyska-k.svg" alt="K" width={30.587} height={38.666} />
            </p>
            <div className="relative aspect-[516/392.343] w-full border border-dashed border-ink/50">
              <Image
                src="/images/kolyska-logo-spacing.svg"
                alt="Kolyska logo with its clear-space area"
                width={396.756}
                height={273.556}
                className="absolute top-[15.18%] left-[11.54%] h-auto w-[76.89%]"
              />
              <span className="absolute top-[4.28%] left-[92.01%] font-display text-[20px] font-light uppercase">
                H
              </span>
            </div>
          </div>
        </div>

        {/* Anatomy */}
        <div className="flex flex-col gap-12 lg:w-[493px]">
          <h3 className="font-serif text-[36px] text-black italic">Anatomy</h3>
          <ul className="flex flex-col gap-[41px]">
            {anatomy.map(({ title, text, src, width, height, gap, rowWidth }) => (
              <li key={title} className={`flex items-center lg:ml-auto ${gap} ${rowWidth}`}>
                <Image src={src} alt="" width={width} height={height} className="shrink-0" />
                <div className="flex w-[333px] max-w-full flex-col gap-2">
                  <h4 className="font-display text-[32px] uppercase">{title}</h4>
                  <p className="text-[16px]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
