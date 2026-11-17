import type { InquiryFormValues } from "../types/inquiry";

/** Kept as a replaceable boundary until a real enquiry endpoint is configured. */
export async function submitInquiry(_values: InquiryFormValues): Promise<void> {
  void _values;
  throw new Error("Enquiry delivery is not configured yet. Please check back soon.");
}
