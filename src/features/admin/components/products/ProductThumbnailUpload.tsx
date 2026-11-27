"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
const MAX_PRODUCT_THUMBNAIL_BYTES = 5 * 1024 * 1024;

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function ProductThumbnailUpload({
  existingUrl,
  onChange,
}: {
  existingUrl?: string | null;
  onChange: (file: File | null) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function selectFile(candidate?: File) {
    setError("");
    if (!candidate) return;
    if (!ACCEPTED_TYPES.includes(candidate.type)) {
      setFile(null);
      setPreviewUrl(null);
      onChange(null);
      setError("Choose a JPEG, PNG, or WebP image.");
      return;
    }
    if (!candidate.size || candidate.size > MAX_PRODUCT_THUMBNAIL_BYTES) {
      setFile(null);
      setPreviewUrl(null);
      onChange(null);
      setError("Choose an image no larger than 5 MiB.");
      return;
    }
    setFile(candidate);
    setPreviewUrl(URL.createObjectURL(candidate));
    onChange(candidate);
  }

  const displayedImage = previewUrl ?? existingUrl;

  return (
    <div className="admin-full-width">
      <label>
        Product thumbnail
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => selectFile(event.currentTarget.files?.[0])}
        />
      </label>
      {displayedImage ? (
        <Image
          src={displayedImage}
          alt="Product thumbnail preview"
          width={240}
          height={160}
          unoptimized
          className="mt-3 h-40 w-60 rounded-md border border-border object-cover"
        />
      ) : (
        <p className="admin-muted mt-2">No thumbnail selected. A thumbnail is required before publishing.</p>
      )}
      {file && <p className="admin-muted mt-2">Selected: {file.name}</p>}
      {error && <p className="admin-form-error mt-2" role="alert">{error}</p>}
      <small className="admin-muted">JPEG, PNG, or WebP. Maximum size: 5 MiB.</small>
    </div>
  );
}
