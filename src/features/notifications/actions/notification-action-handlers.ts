import type { AdminNotificationService } from "../services/notification-service";

type Authorization = () => Promise<unknown>;

export type UnreadCountResult =
  | { success: true; count: number }
  | { success: false; count: 0; message: string };

export type NotificationActionResult = {
  success: boolean;
  message: string;
  changed?: number;
};

export function createNotificationActionHandlers(
  service: Pick<
    AdminNotificationService,
    "getUnreadCount" | "markRead" | "markAllRead"
  >,
  authorize: Authorization,
) {
  return {
    async getUnreadCount(): Promise<UnreadCountResult> {
      await authorize();

      try {
        return { success: true, count: await service.getUnreadCount() };
      } catch (error) {
        console.error("[Admin Notifications] Failed to read unread count.", error);
        return {
          success: false,
          count: 0,
          message: "The unread notification count is temporarily unavailable.",
        };
      }
    },

    async markRead(input: unknown): Promise<NotificationActionResult> {
      await authorize();

      const id = typeof input === "string" ? input.trim() : "";
      if (!id || id.length > 64) {
        return { success: false, message: "Choose a valid notification." };
      }

      try {
        const changed = await service.markRead(id);
        return {
          success: true,
          message: "Notification marked as read.",
          changed: changed ? 1 : 0,
        };
      } catch (error) {
        console.error("[Admin Notifications] Failed to mark notification read.", {
          notificationId: id,
          error,
        });
        return {
          success: false,
          message: "The notification could not be marked as read.",
        };
      }
    },

    async markAllRead(): Promise<NotificationActionResult> {
      await authorize();

      try {
        const changed = await service.markAllRead();
        return {
          success: true,
          message: "All notifications marked as read.",
          changed,
        };
      } catch (error) {
        console.error("[Admin Notifications] Failed to mark all notifications read.", error);
        return {
          success: false,
          message: "Notifications could not be marked as read.",
        };
      }
    },
  };
}
