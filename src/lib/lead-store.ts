import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { StoredLead } from "./leads";

export async function storeLead(lead: StoredLead) {
  const dir = path.join(process.cwd(), "data", "leads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, `${lead.id}.json`), JSON.stringify(lead, null, 2), "utf8");

  const webhook = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhook) return { webhook: "not-configured" as const };

  const response = await fetch(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      id: lead.id,
      createdAt: lead.createdAt,
      status: lead.status,
      bookingConfirmed: false,
      fullName: lead.fullName,
      email: lead.email,
      company: lead.company,
      website: lead.website,
      country: lead.country,
      service: lead.service,
      packageId: lead.packageId,
      packageName: lead.packageName,
      funnel: lead.funnel,
      challenge: lead.challenge,
      timeline: lead.timeline,
      budget: lead.budget,
      phone: lead.phone,
      marketingConsent: lead.marketingConsent,
      attribution: lead.attribution,
    }),
  });

  if (!response.ok) return { webhook: "failed" as const };
  return { webhook: "delivered" as const };
}
