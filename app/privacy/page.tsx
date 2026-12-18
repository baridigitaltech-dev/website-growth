import type { Metadata } from "next";
import { SiteChrome } from "@/components/landing/SiteChrome";
import { getPublicConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice | Bari Digital",
  description: "How Bari Digital uses the details you submit when you request a strategy call.",
};

export default function PrivacyPage() {
  const email = getPublicConfig().contactEmail;
  return (
    <SiteChrome message="Hello Bari Digital, I have a question about the privacy notice.">
      <article className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-navy">Privacy notice</h1>
        <div className="mt-6 space-y-4 text-base leading-7 text-muted">
          <p>
            When you request a strategy call, Bari Digital collects your name, email, company, country, the service you are asking about, and the challenge you describe. Website, phone, and budget are optional.
          </p>
          <p>
            Those details are used to reply and to decide whether a strategy call is a fit. If you tick the separate marketing box, they may also be used to send occasional notes about services. That box is off unless you turn it on.
          </p>
          <p>
            Requests are stored so the team can respond. They are not sold. To ask for a correction or deletion, email {email} and include the request reference if you have one.
          </p>
          <p>
            Analytics, if enabled on this site, loads only after you allow it. Declining analytics does not block the form or WhatsApp.
          </p>
        </div>
      </article>
    </SiteChrome>
  );
}
