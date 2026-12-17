import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Review from "./Review";

// Inter is the review's body font; Oswald, Instrument Serif and JetBrains Mono come from the root layout.
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Thesis review — Veronika Heina",
  description: "Supervisor's review of the Lumières bachelor's thesis — graded excellent, 100 / 100.",
};

export default function ReviewPage() {
  return (
    <div className={`rvp ${inter.variable}`}>
      <Review />
    </div>
  );
}
