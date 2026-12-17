import { Comfortaa, Fraunces, Questrial, Quicksand } from "next/font/google";

// Lumina-only fonts, applied on the page wrapper so Kolyska doesn't load them.

export const comfortaa = Comfortaa({ variable: "--font-comfortaa", subsets: ["latin"], weight: ["300", "400"] });

export const questrial = Questrial({ variable: "--font-questrial", subsets: ["latin"], weight: "400" });

export const quicksand = Quicksand({ variable: "--font-quicksand", subsets: ["latin"], weight: "700" });

export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: "italic",
  axes: ["SOFT", "WONK"],
});

export const luminaFonts = [comfortaa, questrial, quicksand, fraunces].map((f) => f.variable).join(" ");
