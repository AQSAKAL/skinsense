import { Hero } from "./Hero";
import { Problem } from "./Problem";
import { Solution } from "./Solution";
import { ValueProposition } from "./ValueProposition";
import { Scenario } from "./Scenario";
import { TrustIndicators } from "./TrustIndicators";
import { Pricing } from "./Pricing";
import { CTA } from "./CTA";
import { FAQ } from "./FAQ";

export const LandingPage = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      <Solution />
      <ValueProposition />
      <Scenario />
      <TrustIndicators />
      <Pricing />
      <CTA />
      <FAQ />
    </main>
  );
};
