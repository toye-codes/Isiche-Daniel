import { AdminPageHeader } from "@/features/admin/components/shared/AdminPageHeader";

export default function NotificationsLoading() {
  return (
    <>
      <AdminPageHeader
        title="Notifications"
        description="Updates for new enquiries, paid orders, and delivery failures."
      />
      <div className="admin-panel" aria-busy="true" role="status">
        <p className="admin-notifications-loading">Loading notifications…</p>
      </div>
    </>
  );
}
