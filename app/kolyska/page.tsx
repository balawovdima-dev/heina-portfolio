import { CaseHeader, NextProject } from "../components/case/CaseChrome";
import KolyskaHeader from "../components/KolyskaHeader";
import KolyskaLogoSystem from "../components/KolyskaLogoSystem";
import KolyskaColorPairings from "../components/KolyskaColorPairings";
import KolyskaColorSystem from "../components/KolyskaColorSystem";
import KolyskaLogoVariants from "../components/KolyskaLogoVariants";
import KolyskaPackaging from "../components/KolyskaPackaging";
import KolyskaPattern from "../components/KolyskaPattern";
import KolyskaSocialMedia from "../components/KolyskaSocialMedia";
import KolyskaStoryCards from "../components/KolyskaStoryCards";
import KolyskaTypography from "../components/KolyskaTypography";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-cream">
      <CaseHeader theme="kolyska" />
      <KolyskaHeader />
      <KolyskaLogoSystem />
      <KolyskaLogoVariants />
      <KolyskaColorSystem />
      <KolyskaColorPairings />
      <KolyskaTypography />
      <KolyskaPattern />
      <KolyskaPackaging />
      <KolyskaStoryCards />
      <KolyskaSocialMedia />
      <NextProject theme="kolyska" href="/chanra" title="Chanra" caption="03 — Hospitality branding" />
    </main>
  );
}
