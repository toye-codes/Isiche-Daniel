"use server";

import { prisma } from "@/lib/prisma";
import { createAdminNotificationSafely } from "@/features/notifications/services/prisma-notification-service";
import {
  notifyNewEnquiry,
  persistThenNotifyBestEffort,
} from "@/features/notifications/services/notification-events";
import { validateInquiry } from "../schemas/inquirySchema";
import {
  engagementTypes,
  type EngagementType,
  type InquiryFormValues,
  type InquirySubmissionResult,
} from "../types/inquiry";

type ValidInquiryFormValues = Omit<InquiryFormValues, "engagementType"> & {
  engagementType: EngagementType;
};

function isInquiryFormValues(input: unknown): input is ValidInquiryFormValues {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;

  const values = input as Record<string, unknown>;
  const fields: (keyof InquiryFormValues)[] = [
    "fullName",
    "email",
    "engagementType",
    "description",
    "phone",
    "date",
    "location",
    "budget",
  ];

  return fields.every((field) => typeof values[field] === "string") &&
    engagementTypes.some((type) => type === values.engagementType);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function notifyAdmin(
  enquiry: {
    id: string;
    name: string;
    email: string;
    message: string;
    engagementType: EngagementType;
    phone: string | null;
    date: Date | null;
    location: string | null;
    budget: string | null;
    createdAt: Date;
  },
): Promise<void> {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    console.error("Enquiry saved, but ADMIN_EMAIL is not configured.", {
      enquiryId: enquiry.id,
    });
    return;
  }

  const date = enquiry.date?.toISOString().slice(0, 10) ?? "Not provided";
  const details = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Engagement", enquiry.engagementType],
    ["Phone", enquiry.phone ?? "Not provided"],
    ["Project date", date],
    ["Location", enquiry.location ?? "Not provided"],
    ["Budget", enquiry.budget ?? "Not provided"],
    ["Message", enquiry.message],
  ] as const;
  const text = details.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const html = details
    .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
    .join("");

  try {
    const { sendEmail } = await import("@/lib/sendbyte/email");
    const result = await sendEmail({
      to: adminEmail,
      subject: "New project enquiry received",
      text,
      html: `<h1>New project enquiry</h1>${html}`,
    });

    if (!result.success) {
      console.error("Enquiry saved, but the admin notification email failed.", {
        enquiryId: enquiry.id,
        error: result.error,
      });
    }
  } catch (error) {
    console.error("Enquiry saved, but the admin notification email failed.", {
      enquiryId: enquiry.id,
      error,
    });
  }
}

export async function submitInquiry(input: unknown): Promise<InquirySubmissionResult> {
  const errors = validateInquiry(input);
  if (Object.keys(errors).length) {
    return {
      success: false,
      message: "Please correct the highlighted fields and try again.",
      errors,
    };
  }

  if (!isInquiryFormValues(input)) {
    return {
      success: false,
      message: "The enquiry details are invalid. Please review the form and try again.",
    };
  }

  const values = input;
  const projectDate = values.date
    ? new Date(`${values.date}T00:00:00.000Z`)
    : null;

  let enquiry;
  try {
    enquiry = await persistThenNotifyBestEffort(
      () =>
        prisma.enquiry.create({
          data: {
            name: values.fullName.trim(),
            email: values.email.trim(),
            message: values.description.trim(),
            engagementType: values.engagementType,
            phone: values.phone.trim() || null,
            date: projectDate,
            location: values.location.trim() || null,
            budget: values.budget.trim() || null,
          },
          select: {
            id: true,
            name: true,
            email: true,
            message: true,
            engagementType: true,
            phone: true,
            date: true,
            location: true,
            budget: true,
            createdAt: true,
          },
        }),
      (saved) => notifyNewEnquiry(saved, createAdminNotificationSafely),
      (error, saved) => {
        console.error(
          "Enquiry saved, but the admin in-app notification failed.",
          { enquiryId: saved.id, error },
        );
      },
    );
  } catch (error) {
    console.error("Failed to save project enquiry:", error);
    return {
      success: false,
      message: "We couldn't save your enquiry. Please try again later.",
    };
  }

  await notifyAdmin({
    ...enquiry,
    engagementType: values.engagementType,
  });

  return { success: true };
}
