import { Reveal } from "@/components/landing/Reveal";
import type { FunnelConfig } from "@/lib/types";

const spans = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function ProductShowcase({ funnel }: { funnel: FunnelConfig }) {
  if (!funnel.showcase) return null;
  const { title, note, items } = funnel.showcase;

  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="showcase-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">Product visualization</p>
          <h2 id="showcase-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            {title}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">{note}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-6">
          {items.map((item, index) => (
            <Reveal key={item.title} className={`h-full ${spans[index] ?? "lg:col-span-3"}`}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-[#F5F3FF]">
                <Screen kind={index} />
                <div className="flex flex-1 flex-col bg-white p-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Screen({ kind }: { kind: number }) {
  if (kind === 0) {
    return (
      <div className="flex justify-center bg-[#21153E] px-6 py-6" aria-hidden="true">
        <div className="w-28 rounded-[22px] border border-white/20 bg-[#2A1C4E] p-3 text-white">
          <span className="mx-auto block h-1.5 w-8 rounded-full bg-white/20" />
          <span className="mt-3 block h-2 w-14 rounded-full bg-white/70" />
          <span className="mt-2 block h-8 rounded-lg bg-[#7C3AED]" />
          <span className="mt-2 block h-8 rounded-lg bg-white/10" />
          <span className="mt-3 block h-6 rounded-full bg-white text-center text-[10px] font-semibold leading-6 text-[#21153E]">Open</span>
        </div>
      </div>
    );
  }

  if (kind === 1) {
    return (
      <div className="grid grid-cols-4 gap-2 bg-[#21153E] p-4" aria-hidden="true">
        {["Active", "Queue", "Done", "Notes"].map((label) => (
          <span key={label} className="rounded-xl bg-white/10 px-2 py-3">
            <span className="block text-[10px] font-medium text-[#DDD6FE]">{label}</span>
            <span className="mt-2 block h-1.5 w-8 rounded-full bg-[#A78BFA]" />
          </span>
        ))}
      </div>
    );
  }

  if (kind === 5) {
    return (
      <div className="flex items-center gap-3 bg-[#21153E] p-4" aria-hidden="true">
        <span className="h-14 w-14 rounded-2xl border border-dashed border-[#C4B5FD]" />
        <span className="h-14 flex-1 rounded-2xl bg-[#7C3AED]/80" />
        <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-[#21153E]">Click</span>
      </div>
    );
  }

  const rows = kind === 2 ? ["Account", "Orders", "Messages"] : kind === 3 ? ["Date", "Time", "Confirm"] : ["Team", "Tasks", "Reports"];
  return (
    <div className="space-y-2 bg-[#21153E] p-4" aria-hidden="true">
      {rows.map((row, index) => (
        <span key={row} className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
          <span className="text-[11px] font-medium text-white">{row}</span>
          <span className={`h-2 w-8 rounded-full ${index === rows.length - 1 ? "bg-[#7C3AED]" : "bg-white/25"}`} />
        </span>
      ))}
    </div>
  );
}
