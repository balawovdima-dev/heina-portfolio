// Title + description + 200px colour swatch, shared by the Color system
// (193:365) and colour pairings (193:398) rows.

type SwatchCardProps = {
  title: string;
  text: string;
  color: string;
  /** Gap between the text block and the swatch, as in Figma. */
  gap: string;
  /** Content centred on the swatch, e.g. a logo. */
  children?: React.ReactNode;
};

export default function SwatchCard({ title, text, color, gap, children }: SwatchCardProps) {
  return (
    <div className={`flex flex-col ${gap}`}>
      <div className="flex flex-col gap-1">
        <h3 className="font-serif text-[36px] text-black italic">{title}</h3>
        <p className="text-[16px]">{text}</p>
      </div>
      <div
        className="flex h-[200px] items-center justify-center rounded-[10px] border border-ink"
        style={{ backgroundColor: color }}
      >
        {children}
      </div>
    </div>
  );
}
