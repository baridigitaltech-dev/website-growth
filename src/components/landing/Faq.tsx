"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { FunnelConfig } from "@/lib/types";

export function Faq({ funnel }: { funnel: FunnelConfig }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-paper py-20 md:py-28" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">FAQ</p>
          <h2 id="faq-title" className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">
            Questions worth answering before you book
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {funnel.faqs.map((item, index) => {
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            const expanded = open === index;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-semibold tracking-tight text-navy"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    {item.question}
                    <Plus className={`h-5 w-5 shrink-0 text-blue transition duration-200 motion-reduce:transition-none ${expanded ? "rotate-45" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={expanded ? undefined : true} aria-hidden={expanded ? undefined : true}>
                    <p className="pb-5 pr-8 text-sm leading-7 text-muted">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
