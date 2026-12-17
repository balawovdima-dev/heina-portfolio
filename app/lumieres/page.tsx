import type { Metadata } from "next";
import Lumieres from "./Lumieres";
import { playfair } from "./fonts";

export const metadata: Metadata = {
  title: "Lumières — UX/UI case · Veronika Heina",
  description: "A film platform to track, rate and discuss movies — UX research, design system, web & mobile UI.",
};

export default function LumieresPage() {
  return (
    <div className={`lm ${playfair.variable}`}>
      <Lumieres />
    </div>
  );
}
