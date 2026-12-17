// Oswald section heading with the pink bar running in from the left edge
// (Figma: "Group 2232" in Logo system / Color system).

type SectionTitleProps = {
  children: React.ReactNode;
  /** Width of the pink bar on desktop, as in Figma (px). */
  barWidth: number;
  /** Bar fill; Kolyska's pink by default. */
  barClassName?: string;
  /** Heading colour; Kolyska's ink by default. */
  textClassName?: string;
};

export default function SectionTitle({
  children,
  barWidth,
  barClassName = "bg-blush",
  textClassName = "text-ink",
}: SectionTitleProps) {
  return (
    <div className="relative">
      {/* The section is centred at max 1440px; the bar bleeds out to the
          viewport's left edge and keeps its Figma end point (barWidth). */}
      <div
        aria-hidden
        className={`absolute top-[35px] h-[39px] rounded-tr-[22px] ${barClassName}`}
        style={{
          left: "calc((100% - 100vw) / 2)",
          width: `calc((100vw - 100%) / 2 + ${barWidth}px)`,
        }}
      />
      <h2 className={`relative px-6 font-display text-[48px] leading-[normal] uppercase lg:px-[120px] ${textClassName}`}>
        {children}
      </h2>
    </div>
  );
}
