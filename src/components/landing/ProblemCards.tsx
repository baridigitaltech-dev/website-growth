import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

export function ProblemCards({ funnel }: { funnel: FunnelConfig }) {
  return (
    <section className="bg-paper py-20 md:py-28" aria-labelledby="problems-title">
      <div className={`mx-auto grid max-w-6xl gap-10 px-5 ${funnel.problems.length > 4 ? "" : "lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"}`}>
        <Reveal className={funnel.problems.length > 4 ? "max-w-3xl" : ""}>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">The problem</p>
          <h2 id="problems-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            {funnel.problemsTitle ?? "What is getting in the way"}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            {funnel.problemsLede ??
              "These are the situations we hear before a project starts. If none of them match, the strategy call is still the right place to say so."}
          </p>
        </Reveal>
        <div className={`grid gap-4 sm:grid-cols-2 ${funnel.problems.length > 4 ? "lg:grid-cols-3" : ""}`}>
          {funnel.problems.map((problem, index) => (
            <Reveal key={problem.title} className="h-full">
              <article className="h-full rounded-[16px] border border-line bg-card p-5 shadow-[0_10px_30px_rgba(16,24,44,0.04)] transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_16px_36px_rgba(16,24,44,0.07)]">
                <p className="font-display text-sm font-semibold text-brass">0{index + 1}</p>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-navy">{problem.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{problem.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
