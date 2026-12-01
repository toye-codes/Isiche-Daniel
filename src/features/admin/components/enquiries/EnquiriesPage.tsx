import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/admin";
import { enquiryStatusLabels, formatEnquiryTimestamp } from "../../utils/enquiry";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";

export async function EnquiriesPage() {
  await requireAdmin();
  const enquiries = await prisma.enquiry.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      engagementType: true,
      status: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <AdminPageHeader
        title="Enquiries"
        description="Review project requests and keep track of follow-up."
      />
      <div className="admin-panel admin-enquiries-panel">
        {enquiries.length ? (
          <div className="admin-enquiry-table-wrap">
            <table className="admin-enquiry-table">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Engagement</th>
                  <th scope="col">Submitted</th>
                  <th scope="col">Status</th>
                  <th scope="col"><span className="sr-only">Details</span></th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td>{enquiry.name}</td>
                    <td><a href={`mailto:${enquiry.email}`}>{enquiry.email}</a></td>
                    <td>{enquiry.engagementType ?? "—"}</td>
                    <td>{formatEnquiryTimestamp(enquiry.createdAt)}</td>
                    <td>
                      <span className={`admin-enquiry-status admin-enquiry-status--${enquiry.status.toLowerCase()}`}>
                        {enquiryStatusLabels[enquiry.status]}
                      </span>
                    </td>
                    <td>
                      <Link className="admin-text-link" href={`/admin/enquiries/${enquiry.id}`}>
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No enquiries yet"
            detail="New project enquiries will appear here when submitted."
          />
        )}
      </div>
    </>
  );
}
