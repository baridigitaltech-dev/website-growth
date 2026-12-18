import { BookLink } from "@/components/analytics/TrackedActions";
import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

export function StrategyOffer({ funnel }: { funnel: FunnelConfig }) {
  if (!funnel.strategyOffer) return null;
  const offer = funnel.strategyOffer;

  return (
    <section className="bg-paper py-20 md:py-28" aria-labelledby="strategy-offer-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">Strategy call</p>
          <h2 id="strategy-offer-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            {offer.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">{offer.body}</p>
          <BookLink funnel={funnel.slug} location="strategy-offer" className="mt-8">
            Book a Strategy Call
          </BookLink>
        </Reveal>
        <Reveal>
          <div className="rounded-[18px] border border-line bg-white p-6">
            <h3 className="font-display text-lg font-semibold text-navy">During the strategy call, discuss:</h3>
            <ul className="mt-4 space-y-3">
              {offer.points.map((point) => (
                <li key={point} className="border-t border-line pt-3 text-sm leading-6 text-muted">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
