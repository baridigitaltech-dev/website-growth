import { ArrowRight, Check } from "lucide-react";
import { BookLink, WhatsAppLink } from "@/components/analytics/TrackedActions";
import { ProductMockup } from "@/components/landing/ProductMockup";
import { WebsiteMockup } from "@/components/landing/WebsiteMockup";
import type { FunnelConfig } from "@/lib/types";

export function Hero({ funnel }: { funnel: FunnelConfig }) {
  return (
    <section id="overview" className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d7c08a]">{funnel.hero.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl whitespace-pre-line font-display text-[clamp(2.35rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
            {funnel.hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#d5dced]">{funnel.hero.lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookLink funnel={funnel.slug} location="hero">
              Book a Strategy Call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BookLink>
            <WhatsAppLink message={funnel.whatsappMessage} funnel={funnel.slug} location="hero">
              Contact Us on WhatsApp
            </WhatsAppLink>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-6 text-[#b7c0d4]">{funnel.hero.note}</p>
          {funnel.hero.points ? (
            <ul className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {funnel.hero.points.map((point) => (
                <li key={point} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm leading-5 text-white">
                  <Check className="h-4 w-4 shrink-0 text-[#BFDBFE]" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {funnel.mockup.variant === "devices" ? (
          <WebsiteMockup />
        ) : funnel.mockup.variant === "product" ? (
          <ProductMockup />
        ) : (
          <ConceptFrame funnel={funnel} />
        )}
      </div>
    </section>
  );
}

function ConceptFrame({ funnel }: { funnel: FunnelConfig }) {
  return (
    <figure className="relative">
      <div className="absolute -left-6 top-8 hidden h-24 w-24 rounded-full bg-[#1454c8]/30 blur-2xl lg:block" aria-hidden="true" />
      <div className="relative rounded-[20px] border border-white/10 bg-[#f6f1e7] p-5 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">{funnel.mockup.kicker}</p>
          <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-muted">Concept</span>
        </div>
        <p className="mt-3 font-display text-[1.7rem] font-semibold leading-tight tracking-tight text-navy">{funnel.mockup.title}</p>
        <ol className="mt-5 space-y-0">
          {funnel.mockup.rows.map((row, index) => (
            <li key={row.label} className="grid grid-cols-[auto_1fr] gap-3 border-t border-line py-3">
              <span className="font-display text-sm font-semibold text-blue">0{index + 1}</span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{row.label}</span>
                <span className="mt-0.5 block text-sm font-medium text-ink">{row.value}</span>
              </span>
            </li>
          ))}
        </ol>
        <svg viewBox="0 0 320 36" className="mt-2 h-8 w-full text-blue" aria-hidden="true">
          <path d="M4 24 C 70 24, 90 8, 150 12 S 240 30, 316 8" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="316" cy="8" r="3" fill="#8d7038" />
        </svg>
      </div>
      <figcaption className="mt-3 text-xs leading-5 text-[#c5cde0]">
        Illustrative layout. Not a client project and not a result.
      </figcaption>
    </figure>
  );
}
