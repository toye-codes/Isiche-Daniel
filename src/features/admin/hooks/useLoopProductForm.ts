"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAdminUploadManager } from "../components/uploads/UploadManager";
import { MAX_AUDIO_BYTES } from "../../audio-processing/audio-validation";

const currencies = ["NGN", "USD", "EUR"] as const;

export function useLoopProductForm() {
  const router = useRouter();
  const { busy, startUpload } = useAdminUploadManager();
  const submitting = useRef(false);
  const [error, setError] = useState("");
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || busy) return;
    setError("");
    const form = new FormData(event.currentTarget);
    const file = form.get("audioFile");
    if (!(file instanceof File) || !file.size) return setError("Choose the loop audio file before submitting.");
    if (file.size > MAX_AUDIO_BYTES) return setError("Audio files must be no larger than 50 MB.");

    const audioFormat = file.name.split(".").pop()?.toUpperCase() ?? "";
    if (!/^(WAV|MP3|AIFF|AIF|FLAC|M4A|MP4|OGG)$/.test(audioFormat)) return setError("Choose a WAV, MP3, AIFF, FLAC, M4A, MP4, or OGG audio file.");
    const prices = currencies.map((currency) => ({ currency, amount: String(form.get(`price_${currency}`) ?? "").trim() })).filter((price) => price.amount);
    const input = {
      title: String(form.get("title") ?? "").trim(),
      slug: String(form.get("slug") ?? "").trim().toLowerCase(),
      description: String(form.get("description") ?? "").trim(),
      bpm: Number(form.get("bpm")),
      musicalKey: String(form.get("musicalKey") ?? "").trim(),
      audioFormat,
      prices,
    };
    if (!input.title || !input.description || !input.musicalKey || !Number.isInteger(input.bpm) || input.bpm < 1 || !prices.length) {
      return setError("Complete the required product details and add at least one price.");
    }

    submitting.current = true;
    if (!startUpload(input, file, undefined, thumbnailFile ?? undefined)) {
      submitting.current = false;
      setError("An upload is already active. Use the upload panel to retry or finish it first.");
      return;
    }
    router.push("/admin/products");
  }

  return { error, busy, handleSubmit, setThumbnailFile };
}
