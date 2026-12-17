import type { Metadata } from "next";
import { Inter, Nunito, Pinyon_Script } from "next/font/google";
import Portfolio from "./components/home/Portfolio";

// Oswald, Instrument Serif and JetBrains Mono come from the root layout.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], weight: ["600", "700"] });
const pinyonScript = Pinyon_Script({
  variable: "--font-pinyon-script",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Veronika Heina — Graphic & UX/UI Designer",
  description:
    "Portfolio of Veronika Heina — branding, UX/UI, packaging and social media design.",
};

export default function Home() {
  return (
    <div className={`vh-home ${inter.variable} ${nunito.variable} ${pinyonScript.variable}`}>
      <Portfolio />
    </div>
  );
}
