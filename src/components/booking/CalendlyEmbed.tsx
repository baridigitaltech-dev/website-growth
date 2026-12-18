"use client";

import { useEffect, useRef } from "react";
import { strategyCallHref } from "@/lib/site";

type CalendlyWidget = {
  initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
};

export function CalendlyEmbed({ funnel, packageId }: { funnel?: string; packageId?: string }) {
  const parentRef = useRef<HTMLDivElement>(null);
  const url = strategyCallHref(funnel, packageId);

  useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;
    let cancelled = false;

    const mount = () => {
      const calendly = (window as Window & { Calendly?: CalendlyWidget }).Calendly;
      if (!calendly || cancelled) return false;
      parent.replaceChildren();
      calendly.initInlineWidget({ url, parentElement: parent });
      return true;
    };

    if (mount()) return () => {
      cancelled = true;
    };

    const existing = document.querySelector<HTMLScriptElement>('script[data-calendly-widget="true"]');
    const script = existing ?? document.createElement("script");
    if (!existing) {
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.dataset.calendlyWidget = "true";
      document.body.appendChild(script);
    }
    script.addEventListener("load", mount);
    return () => {
      cancelled = true;
      script.removeEventListener("load", mount);
    };
  }, [url]);

  return <div ref={parentRef} className="min-h-[700px] w-full overflow-hidden rounded-[20px] bg-white" />;
}
