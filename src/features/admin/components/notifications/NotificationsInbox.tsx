"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { NotificationType } from "../../../../../generated/prisma/enums";
import {
  markAllNotificationsRead,
  markNotificationRead,
} from "@/features/notifications/actions/notification-actions";
import type { AdminNotificationRecord } from "@/features/notifications/services/notification-service";
import { useNotificationCount } from "../layout/AdminNotificationCount";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";
import { formatAdminTimestamp } from "../../utils/commerce";

type InboxNotification = Omit<
  AdminNotificationRecord,
  "createdAt" | "readAt"
> & {
  createdAt: string;
  readAt: string | null;
};

const notificationTypeLabels: Record<NotificationType, string> = {
  NEW_ENQUIRY: "New enquiry",
  ORDER_PAID: "Payment received",
  DELIVERY_FAILED: "Delivery failed",
};

export function NotificationsInbox({
  initialNotifications,
  initialUnreadCount,
  initialError = null,
}: {
  initialNotifications: InboxNotification[];
  initialUnreadCount: number;
  initialError?: string | null;
}) {
  const router = useRouter();
  const { refresh: refreshBellCount } = useNotificationCount();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [unreadCount, setUnreadCount] = useState(initialUnreadCount);
  const [error, setError] = useState(initialError);
  const [isWorking, setIsWorking] = useState(false);

  async function markOneRead(id: string) {
    setError(null);
    setIsWorking(true);

    try {
      const result = await markNotificationRead(id);
      if (!result.success) {
        setError(result.message);
        return;
      }

      const readAt = new Date().toISOString();
      setNotifications((current) =>
        current.map((notification) =>
          notification.id === id ? { ...notification, readAt } : notification,
        ),
      );
      const refreshedCount = await refreshBellCount();
      setUnreadCount(
        refreshedCount ??
          Math.max(0, unreadCount - (result.changed ?? 0)),
      );
      router.refresh();
    } catch {
      setError("The notification could not be marked as read. Try again.");
    } finally {
      setIsWorking(false);
    }
  }

  async function markAllRead() {
    setError(null);
    setIsWorking(true);

    try {
      const result = await markAllNotificationsRead();
      if (!result.success) {
        setError(result.message);
        return;
      }

      const readAt = new Date().toISOString();
      setNotifications((current) =>
        current.map((notification) => ({ ...notification, readAt })),
      );
      const refreshedCount = await refreshBellCount();
      setUnreadCount(
        refreshedCount ??
          Math.max(0, unreadCount - (result.changed ?? 0)),
      );
      router.refresh();
    } catch {
      setError("Notifications could not be marked as read. Try again.");
    } finally {
      setIsWorking(false);
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Notifications"
        description="Updates for new enquiries, paid orders, and delivery failures."
        action={
          initialError ? (
            <span className="admin-notifications-count">
              Unread count unavailable
            </span>
          ) : unreadCount > 0 ? (
            <button
              className="admin-secondary-button"
              type="button"
              disabled={isWorking}
              onClick={() => void markAllRead()}
            >
              {isWorking ? "Updating…" : "Mark all as read"}
            </button>
          ) : (
            <span className="admin-notifications-count">All caught up</span>
          )
        }
      />

      {error && !initialError && (
        <p className="admin-form-error" role="alert">
          {error}
        </p>
      )}

      {initialError ? (
        <div className="admin-panel">
          <p className="admin-notifications-load-error" role="alert">
            {initialError}
          </p>
        </div>
      ) : (
        <section
          className="admin-panel admin-notifications-panel"
          aria-label="Notification inbox"
          aria-busy={isWorking}
        >
          <div className="admin-notifications-toolbar">
            <p>
              <strong>{unreadCount}</strong>{" "}
              {unreadCount === 1 ? "unread notification" : "unread notifications"}
            </p>
            {notifications.length === 50 && (
              <span>Showing the 50 most recent</span>
            )}
          </div>

          {notifications.length === 0 ? (
            <EmptyState
              title="You're all caught up"
              detail="New enquiries, successful payments, and delivery failures will appear here."
            />
          ) : (
            <ol className="admin-notification-list">
              {notifications.map((notification) => {
                const isUnread = notification.readAt === null;
                const createdAt = new Date(notification.createdAt);

                return (
                  <li
                    className={`admin-notification-item${isUnread ? " is-unread" : ""}`}
                    key={notification.id}
                  >
                    <div className="admin-notification-meta">
                      <span className="admin-notification-type">
                        {notificationTypeLabels[notification.type]}
                      </span>
                      <span className={isUnread ? "is-unread" : undefined}>
                        {isUnread ? "Unread" : "Read"}
                      </span>
                    </div>
                    <Link
                      className="admin-notification-link"
                      href={notification.href}
                    >
                      <strong>{notification.title}</strong>
                      <span>{notification.message}</span>
                    </Link>
                    <div className="admin-notification-footer">
                      <time dateTime={notification.createdAt}>
                        {formatAdminTimestamp(createdAt)}
                      </time>
                      {isUnread && (
                        <button
                          className="admin-notification-read-button"
                          type="button"
                          disabled={isWorking}
                          onClick={() => void markOneRead(notification.id)}
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      )}
    </>
  );
}
