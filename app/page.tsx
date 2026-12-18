import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { getFunnel } from "@/content/funnels";
import { getPublicConfig } from "@/lib/site";

const slug = "website-growth";

export function generateMetadata(): Metadata {
  const funnel = getFunnel(slug);
  const base = getPublicConfig().siteUrl.url;
  return {
    title: funnel?.seoTitle ?? "Bari Digital",
    description: funnel?.seoDescription,
    alternates: base ? { canonical: base } : undefined,
    openGraph: {
      title: funnel?.seoTitle,
      description: funnel?.seoDescription,
      url: base || undefined,
      siteName: "Bari Digital",
      type: "website",
      images: [{ url: "/brand/logo.png", alt: "Bari Digital logo" }],
    },
  };
}

export default function Page() {
  const funnel = getFunnel(slug);
  if (!funnel) {
    throw new Error("Missing funnel " + slug);
  }
  const email = getPublicConfig().contactEmail;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: funnel.name,
    serviceType: funnel.services.join(", "),
    description: funnel.seoDescription,
    provider: {
      "@type": "Organization",
      name: "Bari Digital",
      email,
      address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <LandingPage funnel={funnel} />
    </>
  );
}
