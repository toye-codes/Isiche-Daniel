import { engagementTypes, type InquiryErrors, type InquiryFormValues } from "../types/inquiry";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateInquiry(input: unknown): InquiryErrors {
  const errors: InquiryErrors = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { fullName: "Please complete the enquiry form." };
  }

  const values = input as Partial<Record<keyof InquiryFormValues, unknown>>;
  const name = typeof values.fullName === "string" ? values.fullName.trim() : "";
  const email = typeof values.email === "string" ? values.email.trim() : "";
  const description = typeof values.description === "string" ? values.description.trim() : "";
  const engagementType = typeof values.engagementType === "string" ? values.engagementType : "";
  const phone = typeof values.phone === "string" ? values.phone : "";
  const date = typeof values.date === "string" ? values.date : "";
  const location = typeof values.location === "string" ? values.location : "";
  const budget = typeof values.budget === "string" ? values.budget : "";

  if (!name) errors.fullName = "Please enter your name.";
  else if (name.length < 2) errors.fullName = "Your name must be at least 2 characters.";
  else if (name.length > 100) errors.fullName = "Your name must be 100 characters or fewer.";

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > 254 || !emailPattern.test(email)) errors.email = "Enter a valid email address.";

  if (!engagementType) errors.engagementType = "Choose the kind of project you have in mind.";
  else if (!engagementTypes.some((type) => type === engagementType)) errors.engagementType = "Choose one of the listed enquiry types.";

  if (!description) errors.description = "Tell us a little about the project.";
  else if (description.length < 20) errors.description = "Please add a little more detail (at least 20 characters).";
  else if (description.length > 2000) errors.description = "Keep your description to 2,000 characters or fewer.";

  if (typeof values.phone !== "string") errors.phone = "Enter a valid phone number.";
  else if (phone.length > 40) errors.phone = "Phone number must be 40 characters or fewer.";
  if (typeof values.date !== "string") errors.date = "Enter a valid project date.";
  else if (date && !isValidDate(date)) errors.date = "Enter a valid project date.";
  if (typeof values.location !== "string") errors.location = "Enter a valid location.";
  else if (location.length > 120) errors.location = "Location must be 120 characters or fewer.";
  if (typeof values.budget !== "string") errors.budget = "Enter a valid budget range.";
  else if (budget.length > 80) errors.budget = "Budget range must be 80 characters or fewer.";
  return errors;
}

export const inquiryLimits = { name: 100, email: 254, description: 2000, phone: 40, location: 120, budget: 80 } as const;
