import SectionTitle from "./SectionTitle";
import SwatchCard from "./SwatchCard";

// Figma: "Frame 428" (193:365) — color system.

const colors = [
  {
    name: "Primary",
    text: "The brand’s voice — logo, text, pattern. Nature and eco materials.",
    hex: "#283517",
    rgb: "40,53,23",
    gap: "gap-6",
  },
  {
    name: "Background",
    text: "Paper, cotton and air. The calm base for everything.",
    hex: "#FEFADF",
    rgb: "254,250,223",
    gap: "gap-[29px]",
  },
  {
    name: "Secondary",
    text: "Warmth of wood and kraft. Supports, never leads.",
    hex: "#442D20",
    rgb: "68,45,32",
    gap: "gap-[29px]",
  },
  {
    name: "Accent",
    text: "Tenderness — only the arch, flowers and small details.",
    hex: "#EDC6CA",
    rgb: "237,198,202",
    gap: "gap-[29px]",
  },
];

export default function KolyskaColorSystem() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 pb-12 leading-[normal] text-ink">
      <SectionTitle barWidth={388}>Color system</SectionTitle>

      <ul className="grid gap-12 px-6 sm:grid-cols-2 lg:flex lg:items-end lg:justify-between lg:gap-0 lg:px-[120px]">
        {colors.map(({ name, text, hex, rgb, gap }) => (
          <li key={hex} className="flex flex-col gap-4 lg:w-[277px]">
            <SwatchCard title={name} text={text} color={hex} gap={gap} />
            <p className="font-mono text-[14px] font-medium tracking-[1.12px] text-ink/80 uppercase">
              {hex} • RGB ({rgb})
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
