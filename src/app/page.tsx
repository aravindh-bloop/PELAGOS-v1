import { AuroraBackground } from "@/components/aurora-background";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ProductReveal } from "@/components/product-reveal";
import { Problem } from "@/components/problem";
import { Architecture } from "@/components/architecture";
import { Capabilities } from "@/components/capabilities";
import { Applications } from "@/components/applications";
import { Market } from "@/components/market";
import { Roadmap } from "@/components/roadmap";
import { CTAFooter } from "@/components/cta-footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      {/* Aurora background — fully transparent so aurora is always visible */}
      <AuroraBackground
        className="h-auto min-h-0 bg-transparent dark:bg-transparent"
        showRadialGradient={false}
      >
        <div className="relative z-10 w-full">
          <ProductReveal />
          <Problem />
          <Architecture />
          <Capabilities />
          <Applications />
          <Market />
          <Roadmap />
          <CTAFooter />
        </div>
      </AuroraBackground>
    </>
  );
}
