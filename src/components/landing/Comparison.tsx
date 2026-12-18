import { Check, Minus } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

export function Comparison({ funnel }: { funnel: FunnelConfig }) {
  if (!funnel.comparison) return null;
  const { title, before, after } = funnel.comparison;

  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="comparison-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">Illustrative transformation</p>
          <h2 id="comparison-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            {title}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            This comparison shows the kind of shift the work is aimed at. It is not a verified client case study.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <article className="h-full rounded-[18px] border border-line bg-paper p-6">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-muted">Before</h3>
              <ul className="mt-5 space-y-3">
                {before.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-t border-line pt-3 text-sm leading-6 text-ink">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal className="h-full">
            <article className="h-full rounded-[18px] border-2 border-blue bg-white p-6 shadow-[0_16px_40px_rgba(37,99,235,0.12)]">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-blue">After</h3>
              <ul className="mt-5 space-y-3">
                {after.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-t border-line pt-3 text-sm leading-6 text-ink">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
