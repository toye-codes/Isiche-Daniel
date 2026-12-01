import Link from "next/link";
import { EnquiryStatus } from "../../../../../generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/admin";
import { dashboardMetrics } from "../../services/adminData";
import { enquiryStatusLabels, formatEnquiryTimestamp } from "../../utils/enquiry";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";
import { IntegrationNotice } from "../shared/IntegrationNotice";
import { ArrowRight, ArrowUpRight, ClipboardList, DollarSign, Mail, Users } from "lucide-react";

export async function OverviewPage() {
  await requireAdmin();
  const [openEnquiries, recentEnquiries] = await Promise.all([
    prisma.enquiry.count({
      where: {
        status: { in: [EnquiryStatus.NEW, EnquiryStatus.IN_PROGRESS] },
      },
    }),
    prisma.enquiry.findMany({
      select: {
        id: true,
        name: true,
        engagementType: true,
        status: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);
  const metrics = dashboardMetrics.map((metric) =>
    metric.icon === "enquiries"
      ? { ...metric, value: String(openEnquiries), detail: "New and in progress" }
      : metric,
  );
  const metricIcons = { sales: ArrowUpRight, orders: ClipboardList, customers: Users, enquiries: Mail, revenue: DollarSign };
  return <>
    <AdminPageHeader title="Overview" description="Here's what's happening with your store and business." />
    <IntegrationNotice title="Some business data is not connected" detail="Sales, orders, customers and revenue will appear here after their approved integrations are configured. Enquiry activity below is live." />
    <section className="admin-metric-grid" aria-label="Business metrics">{metrics.map((metric) => { const Icon = metricIcons[metric.icon as keyof typeof metricIcons]; return <article className="admin-metric-card" key={metric.label}><span className="admin-metric-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.8} /></span><span className="admin-metric-label">{metric.label}</span><strong>{metric.value}</strong><small>{metric.detail}</small></article>; })}</section>
    <section className="admin-panel admin-recent-panel"><div className="admin-panel-heading"><div><h2>Recent orders</h2><p>Latest purchases from your store</p></div><Link href="/admin/orders" className="admin-text-link">View orders <ArrowRight aria-hidden="true" size={14} /></Link></div><EmptyState title="Orders will appear here" detail="Connect the order and payment backend to see verified purchases." /></section>
    <section className="admin-panel admin-recent-panel">
      <div className="admin-panel-heading">
        <div><h2>Recent enquiries</h2><p>Latest project requests</p></div>
        <Link href="/admin/enquiries" className="admin-text-link">View enquiries <ArrowRight aria-hidden="true" size={14} /></Link>
      </div>
      {recentEnquiries.length ? (
        <ul className="admin-enquiry-recent-list">
          {recentEnquiries.map((enquiry) => (
            <li key={enquiry.id}>
              <Link href={`/admin/enquiries/${enquiry.id}`}>
                <span><strong>{enquiry.name}</strong><small>{enquiry.engagementType ?? "Project enquiry"}</small></span>
                <span className={`admin-enquiry-status admin-enquiry-status--${enquiry.status.toLowerCase()}`}>
                  {enquiryStatusLabels[enquiry.status]}
                </span>
                <time dateTime={enquiry.createdAt.toISOString()}>{formatEnquiryTimestamp(enquiry.createdAt)}</time>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No enquiries yet" detail="New project enquiries will appear here when submitted." />
      )}
    </section>
    <section className="admin-panel admin-recent-panel"><div className="admin-panel-heading"><div><h2>Recent activity</h2><p>Updates from across your business</p></div><Link href="/admin/notifications" className="admin-text-link">Notifications <ArrowRight aria-hidden="true" size={14} /></Link></div><EmptyState title="No activity data yet" detail="Order and upload events will show here when event tracking is available." /></section>
  </>;
}
