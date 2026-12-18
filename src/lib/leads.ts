import { funnels } from "../content/funnels";
import { budgetOptions, countries, services, timelineOptions } from "../content/options";
import type { Attribution } from "./types";

export type LeadInput = {
  fullName: string;
  email: string;
  company: string;
  website: string;
  country: string;
  countryOther: string;
  service: string;
  packageId: string;
  packageName: string;
  funnel: string;
  challenge: string;
  timeline: string;
  budget: string;
  phone: string;
  privacyAccepted: boolean;
  marketingConsent: boolean;
  honeypot: string;
  attribution: Attribution;
};

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function emptyLead(partial?: Partial<LeadInput>): LeadInput {
  return {
    fullName: "",
    email: "",
    company: "",
    website: "",
    country: "India",
    countryOther: "",
    service: "",
    packageId: "",
    packageName: "",
    funnel: "",
    challenge: "",
    timeline: "",
    budget: "",
    phone: "",
    privacyAccepted: false,
    marketingConsent: false,
    honeypot: "",
    attribution: {},
    ...partial,
  };
}

export function validateLeadStep(step: 1 | 2 | 3, input: LeadInput): LeadErrors {
  const errors: LeadErrors = {};
  if (step === 1) Object.assign(errors, validateContact(input));
  if (step === 2) Object.assign(errors, validateProject(input));
  if (step === 3) Object.assign(errors, validateConsent(input));
  return errors;
}

export function validateLead(input: LeadInput): { ok: true; data: LeadInput } | { ok: false; errors: LeadErrors } {
  const errors = {
    ...validateContact(input),
    ...validateProject(input),
    ...validateConsent(input),
  };
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    data: {
      ...input,
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      company: input.company.trim(),
      website: normalizeWebsite(input.website),
      country: input.country === "Other" ? input.countryOther.trim() : input.country,
      countryOther: input.country === "Other" ? input.countryOther.trim() : "",
      phone: input.phone.replace(/[^\d+]/g, ""),
      challenge: input.challenge.trim(),
      packageName: resolvedPackageName(input),
    },
  };
}

function validateContact(input: LeadInput): LeadErrors {
  const errors: LeadErrors = {};
  if (input.fullName.trim().length < 2 || input.fullName.trim().length > 120) errors.fullName = "Enter your full name.";
  if (!emailPattern.test(input.email.trim()) || input.email.trim().length > 180) errors.email = "Enter a valid work email.";
  if (input.company.trim().length < 2 || input.company.trim().length > 160) errors.company = "Enter the company or brand name.";
  if (!countries.includes(input.country as (typeof countries)[number])) {
    errors.country = "Choose a country.";
  }
  if (input.country === "Other" && input.countryOther.trim().length < 2) {
    errors.countryOther = "Enter your country.";
  }
  if (input.phone.trim()) {
    const digits = input.phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) errors.phone = "Enter a phone number with 8 to 15 digits, or leave it blank.";
  }
  return errors;
}

function validateProject(input: LeadInput): LeadErrors {
  const errors: LeadErrors = {};
  if (input.website.trim() && !normalizeWebsite(input.website)) {
    errors.website = "Enter a valid website URL, or leave it blank.";
  }
  if (!services.includes(input.service as (typeof services)[number])) {
    errors.service = "Choose the service you want to discuss.";
  }
  if (input.funnel && !funnels.some((funnel) => funnel.slug === input.funnel)) {
    errors.funnel = "That page is not a Bari Digital funnel.";
  }
  const funnel = funnels.find((item) => item.slug === input.funnel);
  if (input.packageId) {
    const known = funnel?.packages.some((item) => item.id === input.packageId);
    if (!known) errors.packageId = "Choose a package from this page, or leave it undecided.";
  }
  if (input.challenge.trim().length < 15 || input.challenge.trim().length > 2000) {
    errors.challenge = "Describe the main business challenge in a sentence or two.";
  }
  if (!timelineOptions.some((item) => item.value === input.timeline)) {
    errors.timeline = "Choose a timeline.";
  }
  if (input.budget && !budgetOptions.some((item) => item.value === input.budget)) {
    errors.budget = "Choose a budget range or skip the question.";
  }
  return errors;
}

function validateConsent(input: LeadInput): LeadErrors {
  const errors: LeadErrors = {};
  if (!input.privacyAccepted) {
    errors.privacyAccepted = "Confirm that Bari Digital may use these details to reply.";
  }
  return errors;
}

function resolvedPackageName(input: LeadInput) {
  if (!input.packageId) return "Not chosen yet";
  const funnel = funnels.find((item) => item.slug === input.funnel);
  return funnel?.packages.find((item) => item.id === input.packageId)?.name ?? input.packageName;
}

export function normalizeWebsite(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    if (!url.hostname.includes(".")) return "";
    return url.toString();
  } catch {
    return "";
  }
}

export type StoredLead = LeadInput & {
  id: string;
  createdAt: string;
  status: "request_received";
  bookingConfirmed: false;
};
