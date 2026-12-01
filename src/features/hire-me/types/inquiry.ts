export const engagementTypes = [
  "Live performance",
  "Studio session",
  "Guitar recording",
  "Musical collaboration",
  "Other enquiry",
] as const;

export type EngagementType = (typeof engagementTypes)[number];

export type InquiryFormValues = {
  fullName: string;
  email: string;
  engagementType: EngagementType | "";
  description: string;
  phone: string;
  date: string;
  location: string;
  budget: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryFormValues, string>>;

export type InquirySubmissionResult =
  | { success: true }
  | { success: false; message: string; errors?: InquiryErrors };
