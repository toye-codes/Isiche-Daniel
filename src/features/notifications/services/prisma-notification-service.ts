import "server-only";

import { prisma } from "@/lib/prisma";
import {
  createNotificationService,
  type AdminNotificationRecord,
  type NewAdminNotification,
} from "./notification-service";

const service = createNotificationService({
  async createIfAbsent(notification) {
    const result = await prisma.notification.createMany({
      data: [notification],
      skipDuplicates: true,
    });

    return result.count === 1;
  },

  getNewest(limit): Promise<AdminNotificationRecord[]> {
    return prisma.notification.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
      select: {
        id: true,
        type: true,
        title: true,
        message: true,
        href: true,
        readAt: true,
        createdAt: true,
      },
    });
  },

  getUnreadCount() {
    return prisma.notification.count({ where: { readAt: null } });
  },

  async markUnreadAsRead(id, readAt) {
    const result = await prisma.notification.updateMany({
      where: { id, readAt: null },
      data: { readAt },
    });

    return result.count === 1;
  },

  async markAllUnreadAsRead(readAt) {
    const result = await prisma.notification.updateMany({
      where: { readAt: null },
      data: { readAt },
    });

    return result.count;
  },
});

export const adminNotificationService = service;

export async function createAdminNotificationSafely(
  notification: NewAdminNotification,
): Promise<boolean> {
  try {
    return await service.create(notification);
  } catch (error) {
    console.error("[Admin Notifications] Failed to create notification.", {
      type: notification.type,
      eventKey: notification.eventKey,
      error,
    });
    return false;
  }
}
