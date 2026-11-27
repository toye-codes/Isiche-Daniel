"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { defaultSettings, readSettings, writeSettings, type AdminSettings } from "../../utils/productStorage";

export function SettingsPage() {
  const [settings, setSettings] = useState<AdminSettings>(defaultSettings);
  const [saved, setSaved] = useState(false);
  useEffect(() => setSettings(readSettings()), []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = Object.fromEntries(form.entries()) as unknown as AdminSettings;
    writeSettings(next);
    setSettings(next);
    setSaved(true);
  }
  return <><AdminPageHeader title="Settings" description="Manage your artist profile and store details." /><div className="admin-integration-notice"><span className="admin-notice-icon">i</span><div><strong>Browser-only settings</strong><p>These values are saved in this browser and do not update the live site.</p></div></div>{saved && <p className="admin-form-success" role="status">Settings saved in this browser.</p>}<form onSubmit={submit} className="admin-panel admin-form"><h2>Artist profile</h2><div className="admin-form-grid"><label>Artist or studio name<input name="artistName" required value={settings.artistName} onChange={(e) => setSettings({ ...settings, artistName: e.target.value })} /></label><label>Contact email<input name="contactEmail" type="email" value={settings.contactEmail} onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })} /></label><label>Instagram URL<input name="instagram" type="url" value={settings.instagram} onChange={(e) => setSettings({ ...settings, instagram: e.target.value })} /></label><label>YouTube URL<input name="youtube" type="url" value={settings.youtube} onChange={(e) => setSettings({ ...settings, youtube: e.target.value })} /></label><label>Store currency<select name="currency" value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })}><option value="NGN">NGN — Nigerian naira</option><option value="USD">USD — US dollar</option><option value="GBP">GBP — Pound sterling</option><option value="EUR">EUR — Euro</option></select></label></div><div className="admin-form-actions"><button className="admin-button" type="submit">Save settings</button></div></form></>;
}
