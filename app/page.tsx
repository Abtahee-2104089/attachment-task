import { Hero } from "@/components/Hero";
import { WhyThisSummit } from "@/components/WhyThisSummit";
import { FeaturedSpeakers } from "@/components/FeaturedSpeakers";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import { KeyIssues } from "@/components/KeyIssues";
import { RegionalFocus } from "@/components/RegionalFocus";
import { DonateSection } from "@/components/DonateSection";
import { RegistrationSection } from "@/components/RegistrationSection";
import { EngageSection } from "@/components/EngageSection";

// The homepage is fully driven by Convex queries; skip static prerendering so
// Next.js doesn't try to construct a Convex client at build time.
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyThisSummit />
      <FeaturedSpeakers />
      <PartnersMarquee />
      <KeyIssues />
      <RegionalFocus />
      <EngageSection />
      <DonateSection />
      <RegistrationSection />
    </>
  );
}