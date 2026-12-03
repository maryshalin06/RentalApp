import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import { UnlockScene } from "@/components/landing/unlock-scene";
import { ZeroFees } from "@/components/landing/zero-fees";
import { Pillars } from "@/components/landing/pillars";
import { Journey } from "@/components/landing/journey";
import { RatingsDemo } from "@/components/landing/ratings-demo";
import { Sides } from "@/components/landing/sides";
import { Waitlist } from "@/components/landing/waitlist";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-ink font-sans text-paper">
      <SiteHeader />
      <main>
        <Hero />
        <UnlockScene />
        <ZeroFees />
        <Pillars />
        <Journey />
        <RatingsDemo />
        <Sides />
        <Waitlist />
      </main>
      <SiteFooter />
    </div>
  );
}
