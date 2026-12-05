"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getUnreadNotificationCount } from "@/features/notifications/actions/notification-actions";

type NotificationCountContextValue = {
  unreadCount: number | null;
  refresh: () => Promise<number | null>;
};

const NotificationCountContext =
  createContext<NotificationCountContextValue | null>(null);

export function NotificationCountProvider({
  children,
  pathname,
}: {
  children: ReactNode;
  pathname: string;
}) {
  const [unreadCount, setUnreadCount] = useState<number | null>(null);

  const refresh = useCallback(async () => {
    try {
      const result = await getUnreadNotificationCount();
      if (result.success) {
        setUnreadCount(result.count);
        return result.count;
      }
    } catch {
      // Authorization redirects and transient request failures have no badge.
    }

    setUnreadCount(null);
    return null;
  }, []);

  useEffect(() => {
    let active = true;
    getUnreadNotificationCount()
      .then((result) => {
        if (active) setUnreadCount(result.success ? result.count : null);
      })
      .catch(() => {
        if (active) setUnreadCount(null);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  return (
    <NotificationCountContext.Provider value={{ unreadCount, refresh }}>
      {children}
    </NotificationCountContext.Provider>
  );
}

export function useNotificationCount() {
  const context = useContext(NotificationCountContext);
  if (!context) {
    throw new Error("Notification count must be used inside its provider.");
  }
  return context;
}

export function AdminNotificationBell() {
  const { unreadCount } = useNotificationCount();

  const label =
    unreadCount === null
      ? "Notifications"
      : unreadCount === 1
        ? "Notifications, 1 unread"
        : `Notifications, ${unreadCount} unread`;

  return (
    <Link
      href="/admin/notifications"
      className="admin-icon-button admin-notification-bell"
      aria-label={label}
    >
      <Bell size={18} />
      {unreadCount !== null && unreadCount > 0 && (
        <span className="admin-notification-badge" aria-hidden="true">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </Link>
  );
}
