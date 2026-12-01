"use server";

import { revalidatePath } from "next/cache";
import { EnquiryStatus } from "../../../../generated/prisma/enums";
import { requireAdmin } from "@/lib/auth/admin";
import { prisma } from "@/lib/prisma";

function isEnquiryStatus(value: string): value is EnquiryStatus {
  return Object.values(EnquiryStatus).some((status) => status === value);
}

export async function updateEnquiryStatus(enquiryId: string, status: string) {
  await requireAdmin();

  const id = typeof enquiryId === "string" ? enquiryId.trim() : "";
  if (!id || id.length > 64 || !isEnquiryStatus(status)) {
    return { success: false, message: "Choose a valid enquiry status." };
  }

  try {
    const updated = await prisma.enquiry.updateMany({
      where: { id },
      data: { status },
    });

    if (updated.count !== 1) {
      return { success: false, message: "This enquiry could not be found." };
    }
  } catch (error) {
    console.error("Failed to update enquiry status:", error);
    return { success: false, message: "The enquiry status could not be updated." };
  }

  revalidatePath("/admin/enquiries");
  revalidatePath(`/admin/enquiries/${id}`);
  revalidatePath("/admin");
  return { success: true, message: "Enquiry status updated." };
}
