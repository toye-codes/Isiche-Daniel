"use client";

import Link from "next/link";
import { useLoopProductForm } from "../../hooks/useLoopProductForm";
import { ProductThumbnailUpload } from "./ProductThumbnailUpload";

const currencies = ["NGN", "USD", "EUR"] as const;

export function LoopProductForm() {
  const { error, busy, handleSubmit, setThumbnailFile } = useLoopProductForm();

  return <>
    {error && <p className="admin-form-error" role="alert">{error}</p>}
    <form onSubmit={handleSubmit} className="admin-panel admin-form">
      <div className="admin-form-grid">
        <label>Product title<input name="title" required maxLength={160} autoComplete="off" /></label>
        <label>URL slug<input name="slug" required maxLength={180} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="midnight-signal" autoComplete="off" /></label>
        <label className="admin-full-width">Description<textarea name="description" rows={4} required maxLength={5000} /></label>
        <ProductThumbnailUpload onChange={setThumbnailFile} />
        <label>BPM<input name="bpm" type="number" min="1" max="400" step="1" required /></label>
        <label>Musical key<input name="musicalKey" required maxLength={40} placeholder="A Minor" /></label>
        <fieldset className="admin-price-fields admin-full-width"><legend>Prices</legend><div className="admin-form-grid">{currencies.map((currency) => <label key={currency}>{currency}{currency === "NGN" ? " (required)" : " (optional)"}<input name={`price_${currency}`} type="number" min="0.001" step="0.001" required={currency === "NGN"} inputMode="decimal" /></label>)}</div></fieldset>
        <label className="admin-full-width">Loop audio file<input name="audioFile" type="file" accept="audio/wav,audio/mpeg,audio/aiff,audio/flac,audio/mp4,video/mp4,audio/ogg,.wav,.mp3,.aiff,.aif,.flac,.m4a,.mp4,.ogg" required /><small className="admin-muted">Upload the original audio. MP4 files must contain an audio track. The product remains a draft after the upload completes.</small></label>
      </div>
      <div className="admin-form-actions"><Link className="admin-secondary-button" href="/admin/products">Cancel</Link><button className="admin-button" type="submit" disabled={busy}>{busy ? "Upload in progress…" : "Create draft and upload audio"}</button></div>
    </form>
  </>;
}
