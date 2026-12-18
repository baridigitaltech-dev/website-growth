import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

export function Process({ funnel }: { funnel: FunnelConfig }) {
  return (
    <section id="process" className="bg-white py-20 md:py-28" aria-labelledby="process-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">Process</p>
          <h2 id="process-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            {funnel.processTitle ?? "From the call to a written scope"}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            {funnel.processLede ?? "Dates are agreed in the proposal. They are not printed here, because the scope is not known yet."}
          </p>
        </Reveal>
        <ol className={`mt-10 grid gap-4 ${funnel.process.length === 5 ? "sm:grid-cols-2 lg:grid-cols-5" : "md:grid-cols-4"}`}>
          {funnel.process.map((step, index) => (
            <Reveal key={step.title} as="li" className="h-full rounded-[16px] border border-line bg-paper p-5">
              <span className="font-display text-sm font-semibold text-blue">0{index + 1}</span>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
