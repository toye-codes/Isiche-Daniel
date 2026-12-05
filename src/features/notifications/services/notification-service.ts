import type { NotificationType } from "../../../../generated/prisma/enums";

export const DEFAULT_NOTIFICATION_LIMIT = 50;
export const MAX_NOTIFICATION_LIMIT = 100;

export type NewAdminNotification = {
  type: NotificationType;
  title: string;
  message: string;
  href: string;
  eventKey: string;
};

export type AdminNotificationRecord = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  href: string;
  readAt: Date | null;
  createdAt: Date;
};

export interface NotificationRepository {
  createIfAbsent(notification: NewAdminNotification): Promise<boolean>;
  getNewest(limit: number): Promise<AdminNotificationRecord[]>;
  getUnreadCount(): Promise<number>;
  markUnreadAsRead(id: string, readAt: Date): Promise<boolean>;
  markAllUnreadAsRead(readAt: Date): Promise<number>;
}

export type AdminNotificationService = ReturnType<
  typeof createNotificationService
>;

const trustedAdminHref = /^\/admin\/(?:orders|enquiries)\/[A-Za-z0-9_-]+$/;

export function createNotificationService(repository: NotificationRepository) {
  return {
    async create(notification: NewAdminNotification): Promise<boolean> {
      if (!trustedAdminHref.test(notification.href)) {
        throw new Error("Notification destination must be an internal admin detail page.");
      }

      if (!notification.eventKey.trim()) {
        throw new Error("Notification event key is required.");
      }

      return repository.createIfAbsent(notification);
    },

    getRecent(limit = DEFAULT_NOTIFICATION_LIMIT): Promise<AdminNotificationRecord[]> {
      const boundedLimit =
        Number.isInteger(limit) && limit > 0
          ? Math.min(limit, MAX_NOTIFICATION_LIMIT)
          : DEFAULT_NOTIFICATION_LIMIT;

      return repository.getNewest(boundedLimit);
    },

    getUnreadCount(): Promise<number> {
      return repository.getUnreadCount();
    },

    markRead(id: string, readAt = new Date()): Promise<boolean> {
      const normalizedId = typeof id === "string" ? id.trim() : "";
      if (!normalizedId || normalizedId.length > 64) {
        throw new Error("A valid notification ID is required.");
      }

      return repository.markUnreadAsRead(normalizedId, readAt);
    },

    markAllRead(readAt = new Date()): Promise<number> {
      return repository.markAllUnreadAsRead(readAt);
    },
  };
}
