export function IntegrationNotice({ title = "Connect your store data", detail = "This section is ready for the admin experience. Connect the approved backend before managing live records." }: { title?: string; detail?: string }) {
  return <div className="admin-integration-notice"><span className="admin-notice-icon">i</span><div><strong>{title}</strong><p>{detail}</p></div><span className="admin-setup-badge">Setup required</span></div>;
}
