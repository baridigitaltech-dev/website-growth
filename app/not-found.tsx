import Link from "next/link";
import { SiteChrome } from "@/components/landing/SiteChrome";
import { calendlyStrategyCallUrl } from "@/lib/site";

export default function NotFound() {
  return (
    <SiteChrome message="Hello Bari Digital, I could not find the page I was looking for.">
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-navy">That page is not on this site.</h1>
        <p className="mt-4 text-base leading-7 text-muted">Go back to this page, or book a strategy call.</p>
        <div className="mt-6 flex gap-4 text-sm font-semibold">
          <Link className="text-blue" href="/">
            Home
          </Link>
          <a className="text-blue" href={calendlyStrategyCallUrl}>
            Book a Strategy Call
          </a>
        </div>
      </section>
    </SiteChrome>
  );
}
