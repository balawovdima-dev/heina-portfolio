import SectionTitle from "./SectionTitle";

// Figma: "Frame 440" (193:452) — typography specimens.

type Specimen = { label: string; spec: string; className: string };

const columns: { title: string; specimens: Specimen[] }[] = [
  {
    title: "Headline",
    specimens: [
      { label: "Headline 1", spec: "Aclonica 56px/64px", className: "font-aclonica text-[56px]" },
      { label: "Headline 2", spec: "Aclonica 40px/48px", className: "font-aclonica text-[40px]" },
      {
        label: "Subtitle",
        spec: "Quattrocento Sans 24px/32px",
        className: "font-quattrocento text-[24px] font-bold italic",
      },
    ],
  },
  {
    title: "Body",
    specimens: [
      { label: "Body 1", spec: "Quattrocento Sans 20px/150%", className: "font-quattrocento text-[20px]" },
      { label: "Body 2", spec: "Quattrocento Sans 16px/150%", className: "font-quattrocento text-[16px]" },
      {
        label: "Subtitle",
        spec: "Quattrocento Sans 24px/32px",
        className: "font-quattrocento text-[24px] font-bold italic",
      },
      { label: "Info", spec: "Quattrocento Sans 18px/26px", className: "font-quattrocento text-[18px] font-bold" },
    ],
  },
];

export default function KolyskaTypography() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 pb-24 leading-[normal] text-ink">
      <SectionTitle barWidth={350}>Typography</SectionTitle>

      <div className="flex flex-col gap-16 px-6 md:flex-row md:items-end md:justify-between lg:pr-[249px] lg:pl-[120px]">
        {columns.map(({ title, specimens }) => (
          <div key={title} className="flex flex-col gap-8 md:w-[321px]">
            <h3 className="font-serif text-[36px] text-black italic">{title}</h3>
            <ul className="flex flex-col gap-8">
              {specimens.map(({ label, spec, className }) => (
                <li key={label} className="flex flex-col gap-1">
                  <p className={`text-black ${className}`}>{label}</p>
                  <p className="font-mono text-[14px] font-medium tracking-[1.12px] text-ink/80 uppercase">
                    {spec}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
