import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { emptyLead, validateLead } from "./leads";

const valid = emptyLead({
  fullName: "Asha Sen",
  email: "asha@example.com",
  company: "Northwind Studio",
  website: "northwind.example",
  country: "India",
  service: "Web Development",
  packageId: "enquiry-ready",
  funnel: "web-development",
  challenge: "The current site explains the services but does not create enquiries.",
  timeline: "this-quarter",
  budget: "discuss",
  privacyAccepted: true,
  marketingConsent: false,
});

describe("strategy call validation", () => {
  it("accepts a complete request and normalizes the website", () => {
    const result = validateLead(valid);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.data.website, "https://northwind.example/");
      assert.equal(result.data.packageName, "Enquiry-Ready Site");
      assert.equal(result.data.marketingConsent, false);
    }
  });

  it("rejects a missing email, a short challenge, and a privacy box left unchecked", () => {
    const result = validateLead(emptyLead({ ...valid, email: "not-an-email", challenge: "Too short", privacyAccepted: false }));
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.ok(result.errors.email);
      assert.ok(result.errors.challenge);
      assert.ok(result.errors.privacyAccepted);
    }
  });

  it("allows an empty budget and an empty package", () => {
    const result = validateLead(emptyLead({ ...valid, budget: "", packageId: "", website: "" }));
    assert.equal(result.ok, true);
    if (result.ok) assert.equal(result.data.packageName, "Not chosen yet");
  });

  it("rejects a package that does not belong to the funnel", () => {
    const result = validateLead(emptyLead({ ...valid, packageId: "content-rhythm" }));
    assert.equal(result.ok, false);
  });
});
