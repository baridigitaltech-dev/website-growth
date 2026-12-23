import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readSearchAttribution } from "./attribution";
import { calendlyStrategyCallUrl, publishedGa4MeasurementId, publishedMetaPixelId, publishedWhatsAppE164, resolveGa4Id, resolveMetaPixelId, resolveSiteUrl, resolveWhatsAppNumber, strategyCallHref } from "./site";
import { canTrackBookingConfirmed } from "./tracking";
import { buildWhatsAppUrl } from "./whatsapp";

describe("WhatsApp configuration", () => {
  it("uses an explicit number and refuses a broken one", () => {
    assert.deepEqual(resolveWhatsAppNumber("91 81004 52294", "production"), {
      number: "918100452294",
      source: "env",
    });
    assert.equal(buildWhatsAppUrl("918100452294", "Hello")?.startsWith("https://wa.me/918100452294?text="), true);
    assert.equal(buildWhatsAppUrl("123", "Hello"), null);
    assert.equal(buildWhatsAppUrl(null, "Hello"), null);
  });

  it("falls back only in development and disables the number in production when unset", () => {
    assert.equal(resolveWhatsAppNumber(undefined, "development").number, publishedWhatsAppE164);
    assert.equal(resolveWhatsAppNumber("", "production").number, null);
    assert.equal(resolveWhatsAppNumber("", "production").source, "missing");
  });

  it("sends strategy calls to the Bari Digital Calendly event", () => {
    assert.equal(calendlyStrategyCallUrl, "https://calendly.com/bari-digitaltech/30min");
    const href = new URL(strategyCallHref("website-growth", "business-growth-website"));
    assert.equal(href.origin + href.pathname, "https://calendly.com/bari-digitaltech/30min");
    assert.equal(href.searchParams.get("utm_campaign"), "website-growth");
    assert.equal(href.searchParams.get("utm_content"), "business-growth-website");
  });

  it("tags the site with the supplied GA4 measurement ID", () => {
    assert.equal(resolveGa4Id(undefined), publishedGa4MeasurementId);
    assert.equal(resolveGa4Id(""), "G-0YDQNQ3LS9");
    assert.equal(resolveGa4Id("G-TEST1234"), "G-TEST1234");
    assert.equal(resolveGa4Id("not-an-id"), publishedGa4MeasurementId);
  });

  it("tags the site with the supplied Meta Pixel ID", () => {
    assert.equal(resolveMetaPixelId(undefined), publishedMetaPixelId);
    assert.equal(resolveMetaPixelId(""), "2242186796673528");
    assert.equal(resolveMetaPixelId("1234567890"), "1234567890");
    assert.equal(resolveMetaPixelId("not-a-pixel"), publishedMetaPixelId);
  });

  it("does not invent a production canonical URL", () => {
    assert.equal(resolveSiteUrl(undefined, "production").url, null);
    assert.equal(resolveSiteUrl("https://baridigital.example/", "production").url, "https://baridigital.example");
  });
});

describe("attribution and booking confirmation", () => {
  it("keeps campaign parameters and drops empty ones", () => {
    const parsed = readSearchAttribution("?utm_source=meta&utm_medium=&funnel=web-development&package=enquiry-ready");
    assert.deepEqual(parsed, { utm_source: "meta", funnel: "web-development", package: "enquiry-ready" });
  });

  it("refuses to treat a click or a thank-you visit as a confirmed booking", () => {
    assert.equal(canTrackBookingConfirmed({}), false);
    assert.equal(canTrackBookingConfirmed({ providerConfirmed: false }), false);
    assert.equal(canTrackBookingConfirmed({ providerConfirmed: true }), true);
  });
});
