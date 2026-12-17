import { Playfair_Display } from "next/font/google";

// Lumières-only font (the logo wordmark and italic accents), applied on the page
// wrapper. Oswald, Manrope and JetBrains Mono come from the root layout.
export const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: "500",
  style: ["normal", "italic"],
});
