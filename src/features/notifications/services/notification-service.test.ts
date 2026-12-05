import assert from "node:assert/strict";
import test from "node:test";
import {
  createNotificationService,
  type AdminNotificationRecord,
  type NewAdminNotification,
  type NotificationRepository,
} from "./notification-service";
import {
  notifyDeliveryFailed,
  notifyNewEnquiry,
  notifyOrderPaid,
  persistThenNotifyBestEffort,
} from "./notification-events";
import { createNotificationActionHandlers } from "../actions/notification-action-handlers";

class MemoryNotificationRepository implements NotificationRepository {
  private readonly notifications = new Map<string, AdminNotificationRecord>();
  private readonly eventKeys = new Set<string>();
  private nextId = 0;

  async createIfAbsent(notification: NewAdminNotification): Promise<boolean> {
    if (this.eventKeys.has(notification.eventKey)) return false;

    this.nextId += 1;
    this.eventKeys.add(notification.eventKey);
    this.notifications.set(`notice-${this.nextId}`, {
      ...notification,
      id: `notice-${this.nextId}`,
      readAt: null,
      createdAt: new Date(Date.now() + this.nextId),
    });
    return true;
  }

  async getNewest(limit: number): Promise<AdminNotificationRecord[]> {
    return [...this.notifications.values()]
      .sort((left, right) => right.createdAt.getTime() - left.createdAt.getTime())
      .slice(0, limit)
  }

  async getUnreadCount(): Promise<number> {
    return [...this.notifications.values()].filter(
      (notification) => notification.readAt === null,
    ).length;
  }

  async markUnreadAsRead(id: string, readAt: Date): Promise<boolean> {
    const notification = this.notifications.get(id);
    if (!notification || notification.readAt !== null) return false;
    notification.readAt = readAt;
    return true;
  }

  async markAllUnreadAsRead(readAt: Date): Promise<number> {
    let updated = 0;
    for (const notification of this.notifications.values()) {
      if (notification.readAt === null) {
        notification.readAt = readAt;
        updated += 1;
      }
    }
    return updated;
  }
}

function createHarness() {
  const repository = new MemoryNotificationRepository();
  return {
    repository,
    service: createNotificationService(repository),
  };
}

test("a persisted enquiry creates one notification, but a failed save creates none", async () => {
  const { service } = createHarness();
  let created = 0;

  const saved = await persistThenNotifyBestEffort(
    async () => ({
      id: "enquiry-1",
      name: "Alex",
      message: "Interested in a studio session.",
    }),
    async (enquiry) => {
      await notifyNewEnquiry(enquiry, service.create);
      created += 1;
    },
    (error) => {
      throw error;
    },
  );

  assert.equal(saved.id, "enquiry-1");
  assert.equal(created, 1);
  assert.equal(await service.getUnreadCount(), 1);

  let notifiedAfterFailure = false;
  await assert.rejects(
    persistThenNotifyBestEffort(
      async () => {
        throw new Error("database write failed");
      },
      async () => {
        notifiedAfterFailure = true;
      },
      () => undefined,
    ),
    /database write failed/,
  );
  assert.equal(notifiedAfterFailure, false);
  assert.equal(await service.getUnreadCount(), 1);

  let notificationErrorLogged = false;
  const savedAfterNotificationFailure = await persistThenNotifyBestEffort(
    async () => ({ id: "enquiry-2" }),
    async () => {
      throw new Error("notification store unavailable");
    },
    (error, enquiry) => {
      notificationErrorLogged =
        error instanceof Error &&
        error.message === "notification store unavailable" &&
        enquiry.id === "enquiry-2";
    },
  );
  assert.equal(savedAfterNotificationFailure.id, "enquiry-2");
  assert.equal(notificationErrorLogged, true);
});

test("payment notification is transition-gated and duplicate verification/webhook events deduplicate", async () => {
  const { service } = createHarness();
  const order = {
    id: "order-1",
    reference: "IS-ORDER-1",
    customerName: "Alex",
    totalAmount: "25.00",
    currency: "USD",
  };

  await notifyOrderPaid(order, true, service.create);
  await notifyOrderPaid(order, true, service.create);
  await notifyOrderPaid(order, false, service.create);

  const notifications = await service.getRecent();
  assert.equal(notifications.length, 1);
  assert.equal(notifications[0].type, "ORDER_PAID");
  assert.equal(notifications[0].href, "/admin/orders/order-1");
  assert.equal(await service.getUnreadCount(), 1);
});

test("delivery failures deduplicate per attempt and allow a later failed attempt", async () => {
  const { service } = createHarness();
  const firstAttempt = {
    orderId: "order-2",
    orderReference: "IS-ORDER-2",
    attempt: 1,
  };

  await notifyDeliveryFailed(firstAttempt, true, service.create);
  await notifyDeliveryFailed(firstAttempt, true, service.create);
  await notifyDeliveryFailed(firstAttempt, false, service.create);
  await notifyDeliveryFailed(
    { ...firstAttempt, attempt: 2 },
    true,
    service.create,
  );

  const notifications = await service.getRecent();
  assert.equal(notifications.length, 2);
  assert.deepEqual(
    notifications.map((notification) => notification.type),
    ["DELIVERY_FAILED", "DELIVERY_FAILED"],
  );
  assert.ok(notifications[0].message.includes("attempt 2"));
  assert.ok(notifications[1].message.includes("attempt 1"));
});

test("unread count updates after marking one and all notifications read", async () => {
  const { service } = createHarness();
  const input = {
    type: "NEW_ENQUIRY" as const,
    title: "New enquiry",
    message: "A new project enquiry was received.",
    href: "/admin/enquiries/enquiry-3",
    eventKey: "new-enquiry:enquiry-3",
  };

  await service.create(input);
  await service.create({ ...input, eventKey: "new-enquiry:enquiry-4" });
  assert.equal(await service.getUnreadCount(), 2);

  const [newest, oldest] = await service.getRecent();
  assert.equal(await service.markRead(newest.id), true);
  assert.equal(await service.markRead(newest.id), false);
  assert.equal(await service.getUnreadCount(), 1);
  assert.equal(await service.markAllRead(), 1);
  assert.equal(await service.getUnreadCount(), 0);
  assert.ok(oldest);
});

test("notification service bounds inbox queries and rejects non-admin destinations", async () => {
  let requestedLimit = 0;
  const { repository, service } = createHarness();
  const boundedService = createNotificationService({
    createIfAbsent: (notification) =>
      repository.createIfAbsent(notification),
    async getNewest(limit) {
      requestedLimit = limit;
      return repository.getNewest(limit);
    },
    getUnreadCount: () => repository.getUnreadCount(),
    markUnreadAsRead: (id, readAt) =>
      repository.markUnreadAsRead(id, readAt),
    markAllUnreadAsRead: (readAt) =>
      repository.markAllUnreadAsRead(readAt),
  });

  await boundedService.getRecent(1000);
  assert.equal(requestedLimit, 100);
  await assert.rejects(
    service.create({
      type: "ORDER_PAID",
      title: "Payment received",
      message: "An order was paid.",
      href: "https://example.com/",
      eventKey: "order-paid:unsafe",
    }),
    /internal admin detail page/,
  );
});

test("notification actions authorize every read and write before accessing data", async () => {
  let serviceCalls = 0;
  const handlers = createNotificationActionHandlers(
    {
      async getUnreadCount() {
        serviceCalls += 1;
        return 0;
      },
      async markRead() {
        serviceCalls += 1;
        return true;
      },
      async markAllRead() {
        serviceCalls += 1;
        return 0;
      },
    },
    async () => {
      throw new Error("unauthorized");
    },
  );

  await assert.rejects(handlers.getUnreadCount(), /unauthorized/);
  await assert.rejects(handlers.markRead("notice-1"), /unauthorized/);
  await assert.rejects(handlers.markAllRead(), /unauthorized/);
  assert.equal(serviceCalls, 0);
});
