"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { adminNotificationService } from "../services/prisma-notification-service";
import { createNotificationActionHandlers } from "./notification-action-handlers";

const handlers = createNotificationActionHandlers(
  adminNotificationService,
  requireAdmin,
);

export async function getUnreadNotificationCount() {
  return handlers.getUnreadCount();
}

export async function markNotificationRead(id: unknown) {
  const result = await handlers.markRead(id);
  if (result.success) revalidatePath("/admin/notifications");
  return result;
}

export async function markAllNotificationsRead() {
  const result = await handlers.markAllRead();
  if (result.success) revalidatePath("/admin/notifications");
  return result;
}
