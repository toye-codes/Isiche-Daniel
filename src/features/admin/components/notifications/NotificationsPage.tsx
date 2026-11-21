import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";
import { IntegrationNotice } from "../shared/IntegrationNotice";
export function NotificationsPage() { return <><AdminPageHeader title="Notifications" description="Important updates from orders, payments, enquiries and uploads." /><IntegrationNotice title="Notification events are not connected" detail="This inbox will show actual platform events once an event and notification service is implemented." /><div className="admin-panel"><EmptyState title="You're all caught up" detail="There are no notification records available." /></div></>; }
