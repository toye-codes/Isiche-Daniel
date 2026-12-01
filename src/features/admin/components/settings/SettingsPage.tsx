"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import type { ArtistSettings } from "@/features/artist/types/artistSettings";
import { saveArtistSettings } from "../../actions/save-artist-settings";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import {
  getDefaultStoreCurrency,
  parseStoreCurrency,
  readStoreCurrency,
  subscribeToStoreCurrency,
  writeStoreCurrency,
  type StoreCurrency,
} from "../../utils/productStorage";

export function SettingsPage({ initialSettings }: { initialSettings: ArtistSettings }) {
  const [settings, setSettings] = useState(initialSettings);
  const savedCurrency = useSyncExternalStore(
    subscribeToStoreCurrency,
    readStoreCurrency,
    getDefaultStoreCurrency,
  );
  const [currencyOverride, setCurrencyOverride] = useState<StoreCurrency | null>(null);
  const currency = currencyOverride ?? savedCurrency;
  const [saved, setSaved] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved("");
    setError("");
    setIsSaving(true);

    let currencyWarning = "";
    try {
      writeStoreCurrency(currency);
    } catch {
      currencyWarning = " Store currency could not be saved in this browser.";
    }

    try {
      const result = await saveArtistSettings(settings);
      if (!result.success) {
        setError(`${result.message}${currencyWarning}`);
        return;
      }
      setSettings(result.settings);
      setSaved(`${result.message}${currencyWarning}`);
    } catch {
      setError(`Artist settings could not be saved. Please try again.${currencyWarning}`);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <>
      <AdminPageHeader title="Settings" description="Manage your artist profile and store details." />
      <div className="admin-integration-notice">
        <span className="admin-notice-icon">i</span>
        <div><strong>Live artist profile settings</strong><p>Saved profile details are used across the public website.</p></div>
      </div>
      {saved && <p className="admin-form-success" role="status">{saved}</p>}
      {error && <p className="admin-form-error" role="alert">{error}</p>}
      <form onSubmit={submit} className="admin-panel admin-form">
        <h2>Artist profile</h2>
        <div className="admin-form-grid">
          <label>Artist or studio name<input name="artistName" required maxLength={120} value={settings.artistName} onChange={(event) => setSettings({ ...settings, artistName: event.target.value })} /></label>
          <label>Contact email<input name="contactEmail" type="email" maxLength={254} value={settings.contactEmail} onChange={(event) => setSettings({ ...settings, contactEmail: event.target.value })} /></label>
          <label>Instagram URL<input name="instagramUrl" type="url" maxLength={2048} value={settings.instagramUrl} onChange={(event) => setSettings({ ...settings, instagramUrl: event.target.value })} /></label>
          <label>YouTube URL<input name="youtubeUrl" type="url" maxLength={2048} value={settings.youtubeUrl} onChange={(event) => setSettings({ ...settings, youtubeUrl: event.target.value })} /></label>
          <label>Store currency<select name="currency" value={currency} onChange={(event) => {
            const nextCurrency = parseStoreCurrency(event.target.value);
            if (nextCurrency) setCurrencyOverride(nextCurrency);
          }}><option value="NGN">NGN — Nigerian naira</option><option value="USD">USD — US dollar</option><option value="GBP">GBP — Pound sterling</option><option value="EUR">EUR — Euro</option></select></label>
        </div>
        <div className="admin-form-actions">
          <button className="admin-button" type="submit" disabled={isSaving}>{isSaving ? "Saving…" : "Save settings"}</button>
        </div>
      </form>
    </>
  );
}
