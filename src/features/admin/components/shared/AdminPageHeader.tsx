import type { ReactNode } from "react";

export function AdminPageHeader({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="admin-page-heading"><div><div className="admin-eyebrow">ADMINISTRATION</div><h1>{title}</h1><p>{description}</p></div>{action && <div className="admin-page-action">{action}</div>}</div>;
}
