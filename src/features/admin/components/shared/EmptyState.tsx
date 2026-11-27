import { Inbox } from "lucide-react";

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="admin-empty-state"><span className="admin-empty-icon" aria-hidden="true"><Inbox size={20} strokeWidth={1.7} /></span><strong>{title}</strong><p>{detail}</p></div>;
}
