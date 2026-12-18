import type { FunnelConfig } from "@/lib/types";

export function Proof({ funnel }: { funnel: FunnelConfig }) {
  const verified = funnel.proof.filter((item) => item.verified);
  if (verified.length === 0) return null;

  return (
    <section id="proof" className="bg-paper py-20" aria-labelledby="proof-title">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="proof-title" className="font-display text-4xl font-semibold tracking-tight text-navy">
          Evidence Bari Digital can stand behind
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {verified.map((item) => (
            <article key={item.id} className="rounded-[16px] border border-line bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">{item.kind}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
              {item.source ? <p className="mt-3 text-xs text-muted">Source: {item.source}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
