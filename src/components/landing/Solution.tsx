import { BookLink } from "@/components/analytics/TrackedActions";
import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

export function Solution({ funnel }: { funnel: FunnelConfig }) {
  return (
    <section id="solutions" className="bg-paper py-20 md:py-28" aria-labelledby="solution-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">{funnel.solution.eyebrow}</p>
          <h2 id="solution-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            {funnel.solution.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">{funnel.solution.lede}</p>
        </Reveal>
        {funnel.solution.journey ? (
          <ol
            aria-label="Steps"
            className={`mt-8 flex snap-x gap-3 overflow-x-auto pb-1 [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden ${
              funnel.solution.journey.length > 5 ? "lg:grid lg:grid-cols-6" : "lg:grid lg:grid-cols-5"
            }`}
          >
            {funnel.solution.journey.map((step, index) => (
              <li
                key={step}
                className="flex min-w-[72%] snap-start items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:min-w-[42%] lg:min-w-0"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <span className="text-sm font-semibold leading-5 text-navy">{step}</span>
              </li>
            ))}
          </ol>
        ) : null}
        <div className="mt-10 grid gap-4 md:grid-cols-6">
          {funnel.solution.points.map((point, index) => (
            <Reveal
              key={point.title}
              className={
                funnel.solution.points.length === 2
                  ? "md:col-span-3"
                  : funnel.solution.points.length === 4
                    ? index === 0
                      ? "md:col-span-4 md:row-span-2"
                      : "md:col-span-2"
                    : index === 0
                      ? "md:col-span-6"
                      : "md:col-span-3"
              }
            >
              <article className="h-full rounded-[18px] border border-line bg-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">0{index + 1}</p>
                <h3
                  className={`mt-3 font-display font-semibold tracking-tight text-navy ${
                    index === 0 && funnel.solution.points.length !== 2 ? "text-3xl" : "text-xl"
                  }`}
                >
                  {point.title}
                </h3>
                <p
                  className={`mt-3 leading-7 text-muted ${
                    index === 0 && funnel.solution.points.length !== 2 ? "max-w-xl text-base" : "text-sm"
                  }`}
                >
                  {point.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[18px] bg-navy px-6 py-6 text-white md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">{funnel.midCta.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#d5dced]">{funnel.midCta.body}</p>
          </div>
          <BookLink funnel={funnel.slug} location="mid-page" className="shrink-0">
            Book a Strategy Call
          </BookLink>
        </Reveal>
      </div>
    </section>
  );
}
