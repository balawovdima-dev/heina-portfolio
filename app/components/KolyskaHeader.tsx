import Image from "next/image";
import KolyskaLogo from "./KolyskaLogo";

// Figma: "Kolyska" frame (193:130), top section — photo 193:132,
// gradient overlay 193:133 (1459px tall; the header itself ends at 1265px,
// where the overlay is already solid cream and the Logo System section begins), logo 193:134, columns "Frame 378" 193:164.

const columns = [
  {
    label: "Concept",
    text: "KOLYSKA is a brand concept for handmade soft toys. Each toy comes with a name, a best friend and its own story card — so it becomes a little companion of childhood, not just another thing in the toy box.",
  },
  {
    label: "Problem",
    text: "Kids' brands are often loud, bright and plastic. I wanted the opposite: a calm, natural brand that feels made by hand, speaks to parents who value quality — and still feels magical to a child.",
  },
  {
    label: "Outcome",
    text: "A full identity built around storytelling: a custom logo, a hand-drawn pattern, cotton packaging, kraft tags, story cards, a business card and an Instagram world — all in one gentle, warm system.",
  },
];

// Rectangle 106 fill, read bottom → top (stop positions from Figma).
const overlay =
  "linear-gradient(to top, #FEFADF 16%, rgb(245 241 215 / 0.91) 28%, rgb(234 231 206 / 0.81) 36%, rgb(225 221 197 / 0.71) 41%, rgb(152 150 133 / 0) 100%)";

export default function KolyskaHeader() {
  return (
    <header className="relative isolate overflow-hidden bg-cream font-sans leading-[normal] text-ink lg:min-h-[1265px]">
      {/* Photo: Figma export clipped to the 1440×1459 frame area (2x). */}
      <div className="absolute inset-0 -z-20 lg:bottom-auto lg:h-[1459px]">
        <Image
          src="/images/kolyska-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 lg:bottom-auto lg:h-[1459px]" style={{ backgroundImage: overlay }} />

      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 pt-24 pb-20 lg:px-0 lg:pt-[214px] lg:pb-[112px]">
        <h1 className="w-[180px] lg:w-[260px]">
          <KolyskaLogo className="h-auto w-full" priority />
        </h1>

        <div className="mt-[60vw] grid w-full gap-10 md:grid-cols-3 md:gap-[90px] lg:mt-[570px]">
          {columns.map(({ label, text }) => (
            <section key={label} className="border-l border-ink/35 pt-[7px] pb-4 pl-4 md:min-h-[192px]">
              <h2 className="font-mono text-[16px] font-medium uppercase tracking-[3.04px] text-ink/80">
                {label}
              </h2>
              <p className="mt-4 text-[16px]">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </header>
  );
}
