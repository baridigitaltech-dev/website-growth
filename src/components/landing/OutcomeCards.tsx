import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

export function OutcomeCards({ funnel }: { funnel: FunnelConfig }) {
  return (
    <section className="border-y border-line bg-white py-20 md:py-24" aria-labelledby="outcomes-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">The outcome</p>
          <h2 id="outcomes-title" className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy">
            {funnel.outcomesTitle ?? "What changes when the work is finished"}
          </h2>
        </Reveal>
        <div className={`mt-10 grid gap-8 ${funnel.outcomes.length > 3 ? "sm:grid-cols-2" : "md:grid-cols-3"}`}>
          {funnel.outcomes.map((outcome) => (
            <Reveal key={outcome.title}>
              <article className="border-t-2 border-brass pt-5">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-navy">{outcome.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{outcome.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
