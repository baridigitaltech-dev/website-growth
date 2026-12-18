"use client";

import { useEffect, useState } from "react";
import { loadAttribution } from "@/lib/attribution";
import { trackingFields } from "@/content/funnels";
import { getPublicConfig } from "@/lib/site";
import { track } from "@/lib/tracking";
import { buildWhatsAppUrl, withAttributionNote } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";

export function FloatingWhatsApp({ message, funnel }: { message: string; funnel?: string }) {
  const config = getPublicConfig();
  const href = buildWhatsAppUrl(config.whatsapp.number, message);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Us on WhatsApp"
      inert={visible ? undefined : true}
      className={`group fixed bottom-24 right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-[#05331a] shadow-[0_12px_28px_rgba(10,80,40,0.28)] transition duration-300 motion-reduce:transition-none md:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      onClick={(event) => {
        const attribution = loadAttribution();
        const enriched = buildWhatsAppUrl(
          config.whatsapp.number,
          withAttributionNote(message, attribution.utm_source, funnel),
        );
        track("whatsapp_click", { ...trackingFields(funnel), location: "floating" });
        if (enriched && enriched !== href) {
          event.preventDefault();
          window.open(enriched, "_blank", "noopener,noreferrer");
        }
      }}
    >
      <span className="pointer-events-none absolute right-[calc(100%+0.7rem)] hidden whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
        Contact Us on WhatsApp
      </span>
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
