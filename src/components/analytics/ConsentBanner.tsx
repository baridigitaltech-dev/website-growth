"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getPublicConfig } from "@/lib/site";
import { hasAnalyticsConsent, setAnalyticsConsent } from "@/lib/tracking";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("bd-consent-change", onStoreChange);
  return () => window.removeEventListener("bd-consent-change", onStoreChange);
}

function bannerSnapshot() {
  try {
    const choice = window.localStorage.getItem("bd_analytics_consent");
    return choice !== "granted" && choice !== "denied";
  } catch {
    return false;
  }
}

export function ConsentBanner() {
  const config = getPublicConfig();
  const analyticsConfigured = Boolean(config.ga4Id || config.pixelId);
  const needsChoice = useSyncExternalStore(subscribe, bannerSnapshot, () => false);
  const visible = analyticsConfigured && needsChoice;
  if (!visible) return null;

  return (
    <div className="fixed inset-x-3 bottom-24 z-40 mx-auto max-w-3xl rounded-2xl border border-line bg-card p-4 shadow-[0_16px_40px_rgba(16,24,44,0.14)] md:bottom-6">
      <p className="text-sm leading-6 text-ink">
        Bari Digital uses analytics only after you allow it. Strategy-call and WhatsApp buttons still work if you decline.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="min-h-11 rounded-[12px] bg-navy px-4 text-sm font-semibold text-white"
          onClick={() => setAnalyticsConsent("granted")}
        >
          Allow analytics
        </button>
        <button
          type="button"
          className="min-h-11 rounded-[12px] border border-line bg-white px-4 text-sm font-semibold text-ink"
          onClick={() => setAnalyticsConsent("denied")}
        >
          Decline
        </button>
      </div>
    </div>
  );
}

export function AnalyticsScripts() {
  const config = getPublicConfig();
  const allowed = useSyncExternalStore(subscribe, hasAnalyticsConsent, () => false);

  useEffect(() => {
    if (!allowed) return;
    if (config.ga4Id && !document.getElementById("bd-ga4")) {
      const loader = document.createElement("script");
      loader.id = "bd-ga4";
      loader.async = true;
      loader.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.ga4Id)}`;
      document.head.appendChild(loader);
      const inline = document.createElement("script");
      inline.id = "bd-ga4-inline";
      inline.text = `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config',${JSON.stringify(config.ga4Id)},{anonymize_ip:true});`;
      document.head.appendChild(inline);
    }
    if (config.pixelId && !document.getElementById("bd-pixel")) {
      const inline = document.createElement("script");
      inline.id = "bd-pixel";
      inline.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(config.pixelId)});`;
      document.head.appendChild(inline);
    }
  }, [allowed, config.ga4Id, config.pixelId]);

  return null;
}
