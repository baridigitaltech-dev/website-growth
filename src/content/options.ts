/** Qualification choices. Budget bands are drafts until Bari Digital approves them. */
export const services = [
  "Web Development",
  "UI & UX Design",
  "App Development",
  "Software Development",
  "Video Editing",
  "Social Media Growth",
  "Custom CRM and ERP",
  "Lead Generation Systems and Funnels",
] as const;

export type ServiceName = (typeof services)[number];

export const timelineOptions = [
  { value: "ready", label: "Ready to start once the scope is agreed" },
  { value: "this-month", label: "Hoping to begin this month" },
  { value: "this-quarter", label: "This quarter" },
  { value: "exploring", label: "Still exploring" },
  { value: "unsure", label: "Not sure yet" },
] as const;

/**
 * Optional qualification only. These are not package prices.
 * Bari Digital should replace the bands before they are treated as approved.
 */
export const budgetOptions = [
  { value: "", label: "Skip this question" },
  { value: "discuss", label: "Prefer to discuss on the call" },
  { value: "under-1l", label: "Under ₹1,00,000" },
  { value: "1l-5l", label: "₹1,00,000 – ₹5,00,000" },
  { value: "5l-15l", label: "₹5,00,000 – ₹15,00,000" },
  { value: "15l-plus", label: "Above ₹15,00,000" },
] as const;

export const budgetStatus = "draft" as const;

export const countries = [
  "India",
  "United Arab Emirates",
  "United States",
  "United Kingdom",
  "Singapore",
  "Canada",
  "Australia",
  "Germany",
  "Netherlands",
  "Saudi Arabia",
  "Qatar",
  "Nepal",
  "Bangladesh",
  "Sri Lanka",
  "Other",
] as const;
