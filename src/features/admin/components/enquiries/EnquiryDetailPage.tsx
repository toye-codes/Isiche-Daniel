import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/admin";
import {
  enquiryStatusLabels,
  formatEnquiryProjectDate,
  formatEnquiryTimestamp,
} from "../../utils/enquiry";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EnquiryStatusForm } from "./EnquiryStatusForm";

export async function EnquiryDetailPage({ id }: { id: string }) {
  await requireAdmin();
  const enquiry = await prisma.enquiry.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      message: true,
      engagementType: true,
      phone: true,
      date: true,
      location: true,
      budget: true,
      status: true,
      createdAt: true,
    },
  });

  if (!enquiry) notFound();

  return (
    <>
      <AdminPageHeader
        title="Enquiry details"
        description="Review the project request and contact information."
        action={
          <Link className="admin-secondary-button" href="/admin/enquiries">
            Back to enquiries
          </Link>
        }
      />
      <div className="admin-enquiry-detail-layout">
        <section className="admin-panel">
          <h2>Project details</h2>
          <dl className="admin-enquiry-details">
            <div><dt>Engagement</dt><dd>{enquiry.engagementType ?? "—"}</dd></div>
            <div><dt>Project date</dt><dd>{enquiry.date ? formatEnquiryProjectDate(enquiry.date) : "Not provided"}</dd></div>
            <div><dt>Location</dt><dd>{enquiry.location ?? "Not provided"}</dd></div>
            <div><dt>Budget</dt><dd>{enquiry.budget ?? "Not provided"}</dd></div>
            <div className="admin-enquiry-message"><dt>Project description</dt><dd>{enquiry.message}</dd></div>
          </dl>
        </section>
        <aside className="admin-panel">
          <h2>Contact</h2>
          <dl className="admin-enquiry-details">
            <div><dt>Name</dt><dd>{enquiry.name}</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${enquiry.email}`}>{enquiry.email}</a></dd></div>
            <div><dt>Phone</dt><dd>{enquiry.phone ? <a href={`tel:${enquiry.phone}`}>{enquiry.phone}</a> : "Not provided"}</dd></div>
            <div><dt>Submitted</dt><dd>{formatEnquiryTimestamp(enquiry.createdAt)}</dd></div>
          </dl>
          <div className="admin-enquiry-status-control">
            <p>Current status: <strong>{enquiryStatusLabels[enquiry.status]}</strong></p>
            <EnquiryStatusForm enquiryId={enquiry.id} initialStatus={enquiry.status} />
          </div>
        </aside>
      </div>
    </>
  );
}
