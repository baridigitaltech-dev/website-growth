import { PageEvents } from "@/components/analytics/PageEvents";
import { Comparison } from "@/components/landing/Comparison";
import { FinalCta } from "@/components/landing/FinalCta";
import { Faq } from "@/components/landing/Faq";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { OutcomeCards } from "@/components/landing/OutcomeCards";
import { Packages } from "@/components/landing/Packages";
import { ProblemCards } from "@/components/landing/ProblemCards";
import { Process } from "@/components/landing/Process";
import { ProductShowcase } from "@/components/landing/ProductShowcase";
import { Proof } from "@/components/landing/Proof";
import { Solution } from "@/components/landing/Solution";
import { StrategyOffer } from "@/components/landing/StrategyOffer";
import { StickyMobileCta } from "@/components/landing/StickyMobileCta";
import { WorkSamples } from "@/components/landing/WorkSamples";
import { ConfigNotice } from "@/components/landing/ConfigNotice";
import type { FunnelConfig } from "@/lib/types";

export function LandingPage({ funnel }: { funnel: FunnelConfig }) {
  return (
    <div data-theme={funnel.theme}>
      <PageEvents event="landing_page_view" funnel={funnel.slug} />
      <ConfigNotice />
      <Header mode="landing" funnel={funnel.slug} />
      <main id="main">
        <Hero funnel={funnel} />
        <ProblemCards funnel={funnel} />
        <OutcomeCards funnel={funnel} />
        <Solution funnel={funnel} />
        <Packages funnel={funnel} />
        <Comparison funnel={funnel} />
        {funnel.showcase ? <ProductShowcase funnel={funnel} /> : null}
        {funnel.services.includes("Web Development") ? <WorkSamples /> : null}
        <Process funnel={funnel} />
        <StrategyOffer funnel={funnel} />
        <Faq funnel={funnel} />
        <FinalCta funnel={funnel} />
        <Proof funnel={funnel} />
      </main>
      <Footer
        note={
          funnel.footerNote ??
          `${funnel.name}. Scopes on this page are drafts until a proposal confirms them.`
        }
      />
      <FloatingWhatsApp message={funnel.whatsappMessage} funnel={funnel.slug} />
      <StickyMobileCta funnel={funnel.slug} />
    </div>
  );
}
