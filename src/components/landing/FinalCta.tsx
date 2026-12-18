import { BookLink, WhatsAppLink } from "@/components/analytics/TrackedActions";
import type { FunnelConfig } from "@/lib/types";

export function FinalCta({ funnel }: { funnel: FunnelConfig }) {
  return (
    <section className="bg-paper px-5 pb-24 md:pb-28" aria-labelledby="final-cta-title">
      <div className="mx-auto max-w-6xl rounded-[24px] bg-navy px-6 py-12 text-white md:px-12 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d7c08a]">Strategy call</p>
        <h2 id="final-cta-title" className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight">
          {funnel.finalCta.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#d5dced]">{funnel.finalCta.body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BookLink funnel={funnel.slug} location="final">
            Book a Strategy Call
          </BookLink>
          <WhatsAppLink message={funnel.whatsappMessage} funnel={funnel.slug} location="final">
            Contact Us on WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
