import { adminNotificationService } from "@/features/notifications/services/prisma-notification-service";
import { requireAdmin } from "@/lib/auth/admin";
// import { AdminPageHeader } from "../shared/AdminPageHeader";
import { NotificationsInbox } from "./NotificationsInbox";

export async function NotificationsPage() {
  await requireAdmin();

  let data:
    | {
        notifications: Awaited<
          ReturnType<typeof adminNotificationService.getRecent>
        >;
        unreadCount: number;
      }
    | null = null;

  try {
    const [notifications, unreadCount] = await Promise.all([
      adminNotificationService.getRecent(),
      adminNotificationService.getUnreadCount(),
    ]);
    data = { notifications, unreadCount };
  } catch (error) {
    console.error("[Admin Notifications] Failed to load the inbox.", error);
  }

  if (!data) {
    return (
      <>
        {/* <AdminPageHeader
          title="Notifications"
          description="Updates for new enquiries, paid orders, and delivery failures."
        /> */}
        <NotificationsInbox
          initialNotifications={[]}
          initialUnreadCount={0}
          initialError="Notifications could not be loaded. Refresh the page to try again."
        />
      </>
    );
  }

  const inboxNotifications = data.notifications.map((notification) => ({
    ...notification,
    createdAt: notification.createdAt.toISOString(),
    readAt: notification.readAt?.toISOString() ?? null,
  }));
  const revision = [
    data.unreadCount,
    inboxNotifications[0]?.id ?? "empty",
    inboxNotifications[0]?.createdAt ?? "",
  ].join(":");

  return (
    <NotificationsInbox
      key={revision}
      initialNotifications={inboxNotifications}
      initialUnreadCount={data.unreadCount}
    />
  );
}
