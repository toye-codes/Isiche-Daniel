import { engagementTypes, type InquiryErrors, type InquiryFormValues } from "../types/inquiry";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(values: InquiryFormValues): InquiryErrors {
  const errors: InquiryErrors = {};
  const name = values.fullName.trim();
  const email = values.email.trim();
  const description = values.description.trim();

  if (!name) errors.fullName = "Please enter your name.";
  else if (name.length < 2) errors.fullName = "Your name must be at least 2 characters.";
  else if (name.length > 100) errors.fullName = "Your name must be 100 characters or fewer.";

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > 254 || !emailPattern.test(email)) errors.email = "Enter a valid email address.";

  if (!values.engagementType) errors.engagementType = "Choose the kind of project you have in mind.";
  else if (!engagementTypes.includes(values.engagementType)) errors.engagementType = "Choose one of the listed enquiry types.";

  if (!description) errors.description = "Tell us a little about the project.";
  else if (description.length < 20) errors.description = "Please add a little more detail (at least 20 characters).";
  else if (description.length > 2000) errors.description = "Keep your description to 2,000 characters or fewer.";

  if (values.phone.length > 40) errors.phone = "Phone number must be 40 characters or fewer.";
  if (values.location.length > 120) errors.location = "Location must be 120 characters or fewer.";
  if (values.budget.length > 80) errors.budget = "Budget range must be 80 characters or fewer.";
  return errors;
}

export const inquiryLimits = { name: 100, email: 254, description: 2000, phone: 40, location: 120, budget: 80 } as const;
