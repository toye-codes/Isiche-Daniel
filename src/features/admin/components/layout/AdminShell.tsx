"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bell, Boxes, ClipboardList, House, Mail, Menu, Settings, Users, X } from "lucide-react";
import { adminNavigation } from "../../constants/navigation";
import {
  AdminNotificationBell,
  NotificationCountProvider,
} from "./AdminNotificationCount";

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const icons = { overview: House, products: Boxes, orders: ClipboardList, customers: Users, enquiries: Mail, notifications: Bell, settings: Settings };
  return <nav aria-label="Admin navigation" className="admin-nav">
    {adminNavigation.map((item) => {
      const active = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
      const Icon = icons[item.icon as keyof typeof icons];
      return <Link key={item.href} href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={`admin-nav-link${active ? " is-active" : ""}`}>
        <span className="admin-nav-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.8} /></span><span>{item.label}</span>
      </Link>;
    })}
  </nav>;
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = adminNavigation.find((item) => item.href === pathname) ?? adminNavigation.find((item) => pathname.startsWith(item.href)) ?? adminNavigation[0];
  if (pathname === "/admin/login") return <div className="admin-app">{children}</div>;
  return <NotificationCountProvider pathname={pathname}><div className="admin-app">
    {open && <button className="admin-overlay" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    <aside className={`admin-sidebar${open ? " is-open" : ""}`}>
      <Link href="/admin" className="admin-brand" onClick={() => setOpen(false)}><span className="admin-brand-mark">IS</span><span><strong>Artist studio</strong><small>Administration</small></span></Link>
      <div className="admin-nav-label">WORKSPACE</div><Navigation onNavigate={() => setOpen(false)} />
      <div className="admin-sidebar-foot"><span className="admin-status-dot" /> Admin integrations setup required</div>
    </aside>
    <div className="admin-main">
      <header className="admin-topbar">
        <button className="admin-menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        <div className="admin-breadcrumb">Workspace <span>/</span> <strong>{current.label}</strong></div>
        <div className="admin-top-actions"><AdminNotificationBell /><span className="admin-avatar" aria-label="Administrator">A</span></div>
      </header>
      <main className="admin-content">{children}</main>
    </div>
  </div></NotificationCountProvider>;
}
