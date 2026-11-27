"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  approveLoopPreview,
  createLoopGeneratedPreviewUrl,
} from "../../actions/manage-loop-product";
import {
  DEFAULT_PREVIEW_SECONDS,
  validatePreviewSettings,
} from "../../../audio-processing/audio-validation";

type Props = {
  productId: string;
  originalAudioUploaded: boolean;
  generatedPreviewAvailable: boolean;
  previewStartSeconds: number | null;
  previewDurationSeconds: number | null;
  approvedAt: string | null;
};

export function AudioPreviewManagement({
  productId,
  originalAudioUploaded,
  generatedPreviewAvailable,
  previewStartSeconds,
  previewDurationSeconds,
  approvedAt,
}: Props) {
  const router = useRouter();
  const savedStart = previewStartSeconds ?? 0;
  const savedDuration = previewDurationSeconds ?? DEFAULT_PREVIEW_SECONDS;
  const [start, setStart] = useState(String(savedStart));
  const [duration, setDuration] = useState(String(savedDuration));
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  const parsedStart = Number(start);
  const parsedDuration = Number(duration);
  const settingsError =
    !start.trim() || !duration.trim()
      ? "Enter both a preview start and duration."
      : validatePreviewSettings(parsedStart, parsedDuration);
  const settingsChanged =
    generatedPreviewAvailable &&
    (parsedStart !== savedStart || parsedDuration !== savedDuration);
  const isApproved =
    generatedPreviewAvailable && Boolean(approvedAt) && !settingsChanged;

  async function loadPreviewUrl() {
    setError("");
    setPending(true);
    try {
      setPreviewUrl(await createLoopGeneratedPreviewUrl(productId));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load the generated preview.");
    } finally {
      setPending(false);
    }
  }

  async function generatePreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (settingsError) {
      setError(settingsError);
      return;
    }
    if (!originalAudioUploaded) {
      setError("Upload and verify the original audio before generating a preview.");
      return;
    }

    setPending(true);
    setPreviewUrl("");
    try {
      const response = await fetch("/api/admin/audio-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          previewStartSeconds: parsedStart,
          previewDurationSeconds: parsedDuration,
          forceRegenerate: true,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Preview generation failed.");

      setMessage("Preview generated. It needs approval before it is considered approved.");
      router.refresh();
      setPreviewUrl(await createLoopGeneratedPreviewUrl(productId));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Preview generation failed.");
    } finally {
      setPending(false);
    }
  }

  async function approvePreview() {
    setError("");
    setMessage("");
    setPending(true);
    try {
      await approveLoopPreview(productId);
      setMessage("The current generated preview has been approved.");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not approve this preview.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="admin-panel admin-preview-management" aria-labelledby="audio-preview-heading">
      <div className="admin-panel-heading">
        <div>
          <h2 id="audio-preview-heading">Audio Preview Management</h2>
          <p>Manage the generated preview without changing the original audio.</p>
        </div>
      </div>

      <dl className="admin-preview-status-list">
        <div>
          <dt>Original audio</dt>
          <dd className={originalAudioUploaded ? "admin-status-published" : "admin-muted"}>
            {originalAudioUploaded ? "Uploaded and verified" : "Not uploaded or unavailable"}
          </dd>
        </div>
        <div>
          <dt>Generated preview</dt>
          <dd className={generatedPreviewAvailable ? "admin-status-published" : "admin-muted"}>
            {generatedPreviewAvailable ? "Available" : "Not generated or unavailable"}
          </dd>
        </div>
        <div>
          <dt>Saved preview start</dt>
          <dd>{previewStartSeconds === null ? "Default (0 seconds)" : `${previewStartSeconds} seconds`}</dd>
        </div>
        <div>
          <dt>Saved preview duration</dt>
          <dd>{previewDurationSeconds === null ? `Default (${DEFAULT_PREVIEW_SECONDS} seconds)` : `${previewDurationSeconds} seconds`}</dd>
        </div>
        <div>
          <dt>Approval</dt>
          <dd className={isApproved ? "admin-status-published" : "admin-muted"}>
            {isApproved ? "Approved" : "Not approved"}
          </dd>
        </div>
      </dl>

      <form className="admin-form admin-preview-settings" onSubmit={generatePreview}>
        <div className="admin-form-grid">
          <label>
            Preview start time (seconds)
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={start}
              onChange={(event) => setStart(event.currentTarget.value)}
              aria-invalid={Boolean(settingsError)}
              aria-describedby="preview-start-hint"
            />
            <small id="preview-start-hint" className="admin-muted">Must be zero or greater.</small>
          </label>
          <label>
            Preview duration (seconds)
            <input
              type="number"
              min="30"
              max="45"
              step="0.01"
              required
              value={duration}
              onChange={(event) => setDuration(event.currentTarget.value)}
              aria-invalid={Boolean(settingsError)}
              aria-describedby="preview-duration-hint"
            />
            <small id="preview-duration-hint" className="admin-muted">Choose between 30 and 45 seconds.</small>
          </label>
        </div>
        {settingsError && <p className="admin-form-error" role="alert">{settingsError}</p>}
        {settingsChanged && (
          <p className="admin-muted" role="status">
            These settings differ from the saved preview. Generate the preview to apply them; the old approval does not apply to these settings.
          </p>
        )}
        <p className="admin-muted">
          The server checks that the selected range fits within the original audio before processing.
        </p>
        <div className="admin-form-actions">
          <button className="admin-button" type="submit" disabled={pending || !originalAudioUploaded || Boolean(settingsError)}>
            {pending ? "Generating preview…" : generatedPreviewAvailable ? "Regenerate preview" : "Generate preview"}
          </button>
        </div>
      </form>

      {generatedPreviewAvailable && (
        <div className="admin-generated-preview">
          {previewUrl ? (
            <audio controls src={previewUrl} aria-label="Generated audio preview" />
          ) : (
            <button className="admin-secondary-button" type="button" disabled={pending} onClick={() => void loadPreviewUrl()}>
              {pending ? "Loading…" : "Load preview player"}
            </button>
          )}
          <button
            className="admin-button"
            type="button"
            disabled={pending || isApproved || settingsChanged}
            onClick={() => void approvePreview()}>
            {isApproved ? "Preview approved" : "Approve this preview"}
          </button>
        </div>
      )}

      {message && <p className="admin-form-success" role="status">{message}</p>}
      {error && <p className="admin-form-error" role="alert">{error}</p>}
    </section>
  );
}
