import { Check } from "lucide-react";
import { BookLink, WhatsAppLink } from "@/components/analytics/TrackedActions";
import { Reveal } from "@/components/landing/Reveal";
import { scopeNotice } from "@/lib/site";
import type { FunnelConfig } from "@/lib/types";

export function Packages({ funnel }: { funnel: FunnelConfig }) {
  return (
    <section id="packages" className="bg-paper py-20 md:py-28" aria-labelledby="packages-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">Packages</p>
          <h2 id="packages-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            {funnel.packagesTitle ?? "Choose the depth of the engagement"}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            {funnel.packagesLede ??
              "Three ways to start. The middle scope is the one we recommend when the problem is already costing the business time."}
          </p>
        </Reveal>
        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {funnel.packages.map((item) => (
            <Reveal key={item.id} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-[18px] bg-white p-7 ${
                  item.recommended
                    ? "border-2 border-blue shadow-[0_18px_44px_rgba(15,23,42,0.12)]"
                    : "border border-line shadow-[0_10px_30px_rgba(16,24,44,0.04)]"
                }`}
              >
                {item.recommended ? (
                  <p className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-white">
                    RECOMMENDED
                  </p>
                ) : null}
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7d8da6]">{item.category}</p>
                <h3 className="mt-3 font-display text-[1.65rem] font-semibold tracking-tight text-navy">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                <ul className="mt-5 flex-1 space-y-3 border-t border-line pt-5">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-6 text-[#52627a]">
                      <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-blue-soft text-blue">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <BookLink
                  funnel={funnel.slug}
                  packageId={item.id}
                  location="package"
                  variant={item.recommended ? "primary" : "outline"}
                  className={item.recommended ? "mt-6 w-full" : "mt-6"}
                >
                  <span>Book a Strategy Call</span>
                  <span aria-hidden="true">→</span>
                </BookLink>
                {item.whatsappMessage ? (
                  <WhatsAppLink
                    message={item.whatsappMessage}
                    funnel={funnel.slug}
                    packageName={item.name}
                    location="package"
                    exactMessage
                    className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[14px] border border-[#b7e7c8] bg-white px-4 text-sm font-semibold text-[#075c32] transition hover:bg-[#f3fff7]"
                  >
                    Chat on WhatsApp
                  </WhatsAppLink>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-muted">{funnel.packageFootnote ?? scopeNotice}</p>
      </div>
    </section>
  );
}
