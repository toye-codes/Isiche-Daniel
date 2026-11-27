"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createLoopGeneratedPreviewUrl, deleteDraftProduct, publishLoopProduct } from "../../actions/manage-loop-product";
import { useAdminUploadManager, type LoopProductSubmission } from "../uploads/UploadManager";
import { MAX_AUDIO_BYTES } from "../../../audio-processing/audio-validation";

type Props = {
  product: { id: string; type: "LOOP" | "TUTORIAL"; status: "DRAFT" | "PUBLISHED" | "ARCHIVED"; title: string; slug: string; description: string; bpm: number | null; musicalKey: string | null; audioFormat: string | null; audioDownloadPath: string | null; audioPreviewPath: string | null };
  prices: { currency: string; amount: string }[];
};

export function ProductRowActions({ product, prices }: Props) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const { startUpload } = useAdminUploadManager();
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const loop = product.type === "LOOP";
  const uploaded = Boolean(product.audioDownloadPath);
  const draft = product.status === "DRAFT";

  async function run(action: () => Promise<unknown>) {
    setError(""); setBusy(true);
    try { await action(); router.refresh(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "The action failed."); }
    finally { setBusy(false); }
  }

  function retryWithFile(file?: File) {
    if (!file || !loop) return;
    if (file.size > MAX_AUDIO_BYTES) { setError("Audio files must be no larger than 50 MB."); return; }
    const input: LoopProductSubmission = {
      title: product.title, slug: product.slug, description: product.description,
      bpm: product.bpm ?? 1, musicalKey: product.musicalKey ?? "", audioFormat: file.name.split(".").pop()?.toUpperCase() ?? product.audioFormat ?? "WAV", prices,
    };
    if (!startUpload(input, file, product.id)) setError("Finish or dismiss the current upload before starting another.");
  }

  async function generatePreview() {
    setError(""); setBusy(true);
    try {
      const response = await fetch("/api/admin/audio-preview", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Preview generation failed.");
      router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Preview generation failed."); }
    finally { setBusy(false); }
  }

  return <div className="admin-product-actions-wrap">
    <div className="admin-product-actions">
      {loop && draft && <Link className="admin-secondary-button" href={`/admin/products/${product.id}`}>Edit</Link>}
      {loop && draft && uploaded && <>
        {!product.audioPreviewPath && <button className="admin-secondary-button" type="button" disabled={busy} onClick={() => void generatePreview()}>Generate preview</button>}
        {product.audioPreviewPath && <button className="admin-secondary-button" type="button" disabled={busy} onClick={() => void run(async () => setPreview(await createLoopGeneratedPreviewUrl(product.id)))}>Preview</button>}
        <button className="admin-secondary-button" type="button" disabled={busy} onClick={() => void run(() => publishLoopProduct(product.id))}>Publish</button>
      </>}
      {loop && draft && !uploaded && <>
        <input ref={fileRef} hidden type="file" accept="audio/wav,audio/mpeg,audio/aiff,audio/flac,audio/mp4,audio/ogg,.wav,.mp3,.aiff,.aif,.flac,.m4a,.ogg" onChange={(event) => { retryWithFile(event.currentTarget.files?.[0]); event.currentTarget.value = ""; }} />
        <button className="admin-secondary-button" type="button" onClick={() => fileRef.current?.click()}>Retry upload</button>
      </>}
      {draft && <button className="admin-secondary-button admin-danger-button" type="button" disabled={busy} onClick={() => { if (window.confirm(`Delete draft “${product.title}” and its audio file?`)) void run(() => deleteDraftProduct(product.id)); }}>Delete</button>}
    </div>
    {preview && <div className="admin-preview-audio"><audio controls src={preview} aria-label={`Preview ${product.title}`} /><button type="button" className="admin-upload-dismiss" onClick={() => setPreview("")}>Close preview</button></div>}
    {error && <p className="admin-form-error" role="alert">{error}</p>}
  </div>;
}
