import Link from "next/link";
import { dashboardMetrics } from "../../services/adminData";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";
import { IntegrationNotice } from "../shared/IntegrationNotice";
import { ArrowRight, ArrowUpRight, ClipboardList, DollarSign, Mail, Users } from "lucide-react";

export function OverviewPage() {
  const metricIcons = { sales: ArrowUpRight, orders: ClipboardList, customers: Users, enquiries: Mail, revenue: DollarSign };
  return <>
    <AdminPageHeader title="Overview" description="Here's what's happening with your store and business." />
    <IntegrationNotice title="Live business data is not connected" detail="Metrics and recent activity will appear here after the store database, payment verification and enquiry services are configured. No sample figures are shown as real performance." />
    <section className="admin-metric-grid" aria-label="Business metrics">{dashboardMetrics.map((metric) => { const Icon = metricIcons[metric.icon as keyof typeof metricIcons]; return <article className="admin-metric-card" key={metric.label}><span className="admin-metric-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.8} /></span><span className="admin-metric-label">{metric.label}</span><strong>{metric.value}</strong><small>{metric.detail}</small></article>; })}</section>
    <section className="admin-panel admin-recent-panel"><div className="admin-panel-heading"><div><h2>Recent orders</h2><p>Latest purchases from your store</p></div><Link href="/admin/orders" className="admin-text-link">View orders <ArrowRight aria-hidden="true" size={14} /></Link></div><EmptyState title="Orders will appear here" detail="Connect the order and payment backend to see verified purchases." /></section>
    <section className="admin-panel admin-recent-panel"><div className="admin-panel-heading"><div><h2>Recent activity</h2><p>Updates from across your business</p></div><Link href="/admin/notifications" className="admin-text-link">Notifications <ArrowRight aria-hidden="true" size={14} /></Link></div><EmptyState title="No activity data yet" detail="New orders, enquiries and upload events will show here when event data is available." /></section>
  </>;
}
