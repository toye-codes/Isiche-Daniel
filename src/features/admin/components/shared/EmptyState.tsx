export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="admin-empty-state"><span className="admin-empty-icon">⌁</span><strong>{title}</strong><p>{detail}</p></div>;
}
