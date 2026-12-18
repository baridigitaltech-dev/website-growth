"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { funnels } from "@/content/funnels";
import { budgetOptions, budgetStatus, countries, services, timelineOptions } from "@/content/options";
import { captureAttributionFromLocation, loadAttribution } from "@/lib/attribution";
import { emptyLead, validateLead, validateLeadStep, type LeadErrors, type LeadInput } from "@/lib/leads";
import { track } from "@/lib/tracking";

export function BookingForm() {
  const params = useSearchParams();
  const router = useRouter();
  const funnelSlug = params.get("funnel") ?? "";
  const packageId = params.get("package") ?? "";
  const funnel = funnels.find((item) => item.slug === funnelSlug);
  const selectedPackage = funnel?.packages.find((item) => item.id === packageId);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [lead, setLead] = useState<LeadInput>(() =>
    emptyLead({
      funnel: funnel?.slug ?? "",
      packageId: selectedPackage?.id ?? "",
      packageName: selectedPackage?.name ?? "",
      service: selectedPackage?.service ?? funnel?.primaryService ?? "",
    }),
  );
  const [errors, setErrors] = useState<LeadErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [started, setStarted] = useState(false);

  const packages = funnel?.packages ?? [];
  const progress = useMemo(() => ["About you", "The work", "Review"], []);

  function update<K extends keyof LeadInput>(key: K, value: LeadInput[K]) {
    setLead((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function markStarted() {
    if (started) return;
    setStarted(true);
    captureAttributionFromLocation(window.location.search, {
      funnel: funnel?.slug,
      package: selectedPackage?.id,
    });
    track("qualification_form_start", { funnel: funnel?.slug ?? "", package: selectedPackage?.id ?? "" });
  }

  function continueStep() {
    const nextErrors = validateLeadStep(step, lead);
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setStep((current) => (current < 3 ? ((current + 1) as 1 | 2 | 3) : current));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (step < 3) {
      continueStep();
      return;
    }
    const nextErrors = validateLeadStep(3, lead);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const attribution = loadAttribution();
    const payload: LeadInput = { ...lead, attribution };
    const checked = validateLead(payload);
    if (!checked.ok) {
      setErrors(checked.errors);
      setStep(1);
      return;
    }

    setSubmitting(true);
    setFormError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(checked.data),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        stored?: boolean;
        id?: string;
        message?: string;
        errors?: LeadErrors;
        bookingConfirmed?: boolean;
      };
      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setFormError(data.message || "The request was not saved. Please check the form and try again.");
        setSubmitting(false);
        return;
      }
      if (data.stored && data.id) {
        track("lead_submitted", {
          funnel: checked.data.funnel,
          package: checked.data.packageId,
          lead_id: data.id,
        });
      }
      if (data.bookingConfirmed === true) {
        track("booking_confirmed", { lead_id: data.id, funnel: checked.data.funnel }, { providerConfirmed: true });
      }
      router.push(data.id ? `/thank-you?ref=${encodeURIComponent(data.id)}` : "/thank-you");
    } catch {
      setFormError("The request could not be sent. Check your connection, or contact Bari Digital on WhatsApp.");
      setSubmitting(false);
    }
  }

  return (
    <form
      className="rounded-[20px] border border-line bg-card p-5 shadow-[0_16px_40px_rgba(16,24,44,0.05)] sm:p-8"
      onSubmit={submit}
      onFocus={markStarted}
      noValidate
      onKeyDown={(event) => {
        if (event.key !== "Enter" || step === 3) return;
        const target = event.target;
        if (!(target instanceof HTMLElement) || target.tagName === "TEXTAREA") return;
        event.preventDefault();
        continueStep();
      }}
    >
      <ol className="grid grid-cols-3 gap-2" aria-label="Form progress">
        {progress.map((label, index) => {
          const number = index + 1;
          const active = step === number;
          const done = step > number;
          return (
            <li key={label} className="min-w-0">
              <p className={`truncate text-xs font-semibold uppercase tracking-[0.12em] ${active || done ? "text-blue" : "text-muted"}`}>
                0{number} {label}
              </p>
              <span className={`mt-2 block h-1 rounded-full ${active || done ? "bg-blue" : "bg-line"}`} />
            </li>
          );
        })}
      </ol>

      {funnel ? (
        <p className="mt-5 text-sm leading-6 text-muted">
          Page: <span className="font-medium text-ink">{funnel.name}</span>
          {selectedPackage ? (
            <>
              {" "}
              · Package: <span className="font-medium text-ink">{selectedPackage.name}</span>
            </>
          ) : null}
        </p>
      ) : null}

      {step === 1 ? (
        <div className="mt-6 grid gap-4">
          <Field id="fullName" label="Full name" error={errors.fullName} value={lead.fullName} autoComplete="name" onChange={(value) => update("fullName", value)} />
          <Field id="email" label="Work email" type="email" error={errors.email} value={lead.email} autoComplete="email" onChange={(value) => update("email", value)} hint="A company email is ideal. A personal email is fine if that is how you work." />
          <Field id="company" label="Company or brand" error={errors.company} value={lead.company} autoComplete="organization" onChange={(value) => update("company", value)} />
          <Select id="country" label="Country" value={lead.country} error={errors.country} onChange={(value) => update("country", value)}>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </Select>
          {lead.country === "Other" ? (
            <Field id="countryOther" label="Your country" error={errors.countryOther} value={lead.countryOther} onChange={(value) => update("countryOther", value)} />
          ) : null}
          <Field id="phone" label="Phone, optional" type="tel" error={errors.phone} value={lead.phone} autoComplete="tel" onChange={(value) => update("phone", value)} />
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-6 grid gap-4">
          <Field id="website" label="Website, if you have one" error={errors.website} value={lead.website} autoComplete="url" onChange={(value) => update("website", value)} />
          <Select id="service" label="Service" value={lead.service} error={errors.service} onChange={(value) => update("service", value)}>
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </Select>
          {packages.length > 0 ? (
            <Select
              id="packageId"
              label="Package"
              value={lead.packageId}
              error={errors.packageId}
              onChange={(value) => {
                const match = packages.find((item) => item.id === value);
                setLead((current) => ({
                  ...current,
                  packageId: value,
                  packageName: match?.name ?? "",
                  service: match?.service ?? current.service,
                }));
              }}
            >
              <option value="">Not chosen yet</option>
              {packages.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </Select>
          ) : null}
          <div>
            <label htmlFor="challenge" className="text-sm font-medium text-ink">
              Primary business challenge
            </label>
            <textarea
              id="challenge"
              required
              rows={5}
              value={lead.challenge}
              onChange={(event) => update("challenge", event.target.value)}
              aria-invalid={Boolean(errors.challenge)}
              aria-describedby={errors.challenge ? "challenge-error" : undefined}
              className="mt-1.5 w-full rounded-[12px] border border-line bg-white px-3 py-3 text-base leading-6 outline-none"
              placeholder="What is stuck, and what would a useful outcome look like?"
            />
            {errors.challenge ? (
              <p id="challenge-error" className="mt-1 text-sm text-danger" role="alert">
                {errors.challenge}
              </p>
            ) : null}
          </div>
          <Select id="timeline" label="Project timeline" value={lead.timeline} error={errors.timeline} onChange={(value) => update("timeline", value)}>
            <option value="">Choose a timeline</option>
            {timelineOptions.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </Select>
          <Select id="budget" label="Approximate budget, optional" value={lead.budget} error={errors.budget} onChange={(value) => update("budget", value)}>
            {budgetOptions.map((item) => (
              <option key={item.label} value={item.value}>
                {item.label}
              </option>
            ))}
          </Select>
          {budgetStatus === "draft" ? (
            <p className="text-xs leading-5 text-muted">Budget bands are a draft qualification aid. They are not a quote, and you can skip them.</p>
          ) : null}
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-6 space-y-5">
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <ReviewItem label="Name" value={lead.fullName} />
            <ReviewItem label="Email" value={lead.email} />
            <ReviewItem label="Company" value={lead.company} />
            <ReviewItem label="Country" value={lead.country === "Other" ? lead.countryOther : lead.country} />
            <ReviewItem label="Service" value={lead.service} />
            <ReviewItem label="Package" value={lead.packageName || "Not chosen yet"} />
            <ReviewItem label="Timeline" value={timelineOptions.find((item) => item.value === lead.timeline)?.label ?? ""} />
            <div className="sm:col-span-2">
              <ReviewItem label="Challenge" value={lead.challenge} />
            </div>
          </dl>
          <div>
            <label className="flex items-start gap-3 text-sm leading-6" htmlFor="privacyAccepted">
              <input
                id="privacyAccepted"
                type="checkbox"
                className="mt-1 h-4 w-4"
                checked={lead.privacyAccepted}
                onChange={(event) => update("privacyAccepted", event.target.checked)}
                aria-invalid={Boolean(errors.privacyAccepted)}
                aria-describedby={errors.privacyAccepted ? "privacy-error" : "privacy-note"}
              />
              <span>Bari Digital may use these details to reply to this strategy-call request. Read the <Link className="underline" href="/privacy">privacy notice</Link>.</span>
            </label>
            <p id="privacy-note" className="mt-1 pl-7 text-xs leading-5 text-muted">
              Submitting this form records a request. It does not confirm a time on the calendar.
            </p>
            {errors.privacyAccepted ? (
              <p id="privacy-error" className="mt-1 pl-7 text-sm text-danger" role="alert">
                {errors.privacyAccepted}
              </p>
            ) : null}
          </div>
          <label className="flex items-start gap-3 text-sm leading-6" htmlFor="marketingConsent">
            <input
              id="marketingConsent"
              type="checkbox"
              className="mt-1 h-4 w-4"
              checked={lead.marketingConsent}
              onChange={(event) => update("marketingConsent", event.target.checked)}
            />
            <span>Optional: send occasional notes about Bari Digital services. Leave this unchecked if you only want a reply to this request.</span>
          </label>
        </div>
      ) : null}

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true" inert>
        <label htmlFor="honeypot">Company website</label>
        <input id="honeypot" tabIndex={-1} autoComplete="off" value={lead.honeypot} onChange={(event) => update("honeypot", event.target.value)} />
      </div>

      {formError ? (
        <p className="mt-4 text-sm text-danger" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {step > 1 ? (
          <button type="button" className="min-h-12 rounded-[14px] border border-line bg-white px-5 text-sm font-semibold" onClick={() => setStep((current) => (current > 1 ? ((current - 1) as 1 | 2 | 3) : current))}>
            Back
          </button>
        ) : null}
        {step < 3 ? (
          <button key="continue" type="button" className="min-h-12 rounded-[14px] bg-blue px-5 text-sm font-semibold text-white" onClick={continueStep}>
            Continue
          </button>
        ) : (
          <button key="submit" type="submit" className="min-h-12 rounded-[14px] bg-blue px-5 text-sm font-semibold text-white disabled:opacity-60" disabled={submitting} aria-busy={submitting}>
            {submitting ? "Sending request…" : "Submit strategy call request"}
          </button>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className="mt-1.5 h-12 w-full rounded-[12px] border border-line bg-white px-3 text-base outline-none"
      />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs leading-5 text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  error,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-1.5 h-12 w-full rounded-[12px] border border-line bg-white px-3 text-base outline-none"
      >
        {children}
      </select>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[12px] bg-paper px-3 py-2">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{label}</dt>
      <dd className="mt-1 text-ink">{value || "—"}</dd>
    </div>
  );
}
