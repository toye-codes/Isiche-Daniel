"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { claimLoopPreview, releaseLoopPreview } from "../services/loopPreviewManager";
import type { LoopProduct } from "../types/loop";

let latestPreviewRequestId = 0;
let activePreviewRequest: AbortController | null = null;

export function LoopPreviewPlayer({ product }: { product: LoopProduct }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const pendingRequestIdRef = useRef<number | null>(null);
  const requestControllerRef = useRef<AbortController | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => () => {
    const controller = requestControllerRef.current;
    if (controller && controller === activePreviewRequest) {
      latestPreviewRequestId += 1;
      controller.abort();
      activePreviewRequest = null;
    }
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      releaseLoopPreview(audio);
    }
  }, []);

  const togglePreview = async () => {
    const audio = audioRef.current;
    if (!audio || !product.previewAvailable) return;
    if (pendingRequestIdRef.current !== null) {
      if (pendingRequestIdRef.current === latestPreviewRequestId) {
        latestPreviewRequestId += 1;
      }
      requestControllerRef.current?.abort();
      pendingRequestIdRef.current = null;
      requestControllerRef.current = null;
      audio.pause();
      setIsLoading(false);
      releaseLoopPreview(audio);
      return;
    }

    if (!audio.paused) {
      audio.pause();
      return;
    }

    activePreviewRequest?.abort();
    const requestId = ++latestPreviewRequestId;
    const controller = new AbortController();
    activePreviewRequest = controller;
    requestControllerRef.current = controller;
    pendingRequestIdRef.current = requestId;
    setHasError(false);
    setIsLoading(true);
    claimLoopPreview(audio);

    try {
      const response = await fetch(
        `/api/loops/${encodeURIComponent(product.id)}/preview`,
        { cache: "no-store", signal: controller.signal },
      );
      const result: unknown = await response.json().catch(() => null);
      if (requestId !== latestPreviewRequestId) return;
      if (
        !response.ok ||
        !result ||
        typeof result !== "object" ||
        !("url" in result) ||
        typeof result.url !== "string"
      ) {
        throw new Error("Preview unavailable.");
      }

      audio.src = result.url;
      audio.load();
      if (requestId !== latestPreviewRequestId) return;
      claimLoopPreview(audio);
      await audio.play();
    } catch {
      if (requestId !== latestPreviewRequestId) return;
      setIsLoading(false);
      setIsPlaying(false);
      setHasError(true);
      releaseLoopPreview(audio);
    } finally {
      if (pendingRequestIdRef.current === requestId) {
        pendingRequestIdRef.current = null;
        requestControllerRef.current = null;
        setIsLoading(false);
      }
      if (activePreviewRequest === controller) activePreviewRequest = null;
    }
  };

  const updateProgress = (audio: HTMLAudioElement) => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setProgress((audio.currentTime / audio.duration) * 100);
    }
  };

  const previewMessage = !product.previewAvailable
    ? "Preview coming soon"
    : hasError
      ? "Preview unavailable"
      : isLoading
        ? "Loading preview"
        : isPlaying
          ? "Playing preview"
          : "Preview ready";

  return (
    <div className="loop-preview" aria-label={`${product.title} audio preview`}>
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => { setIsPlaying(true); setIsLoading(false); }}
        onPause={(event) => { setIsPlaying(false); setIsLoading(false); releaseLoopPreview(event.currentTarget); }}
        onWaiting={() => setIsLoading(true)}
        onTimeUpdate={(event) => updateProgress(event.currentTarget)}
        onDurationChange={(event) => updateProgress(event.currentTarget)}
        onEnded={(event) => { setIsPlaying(false); setProgress(0); releaseLoopPreview(event.currentTarget); event.currentTarget.currentTime = 0; }}
        onError={(event) => { setIsLoading(false); setIsPlaying(false); setHasError(true); releaseLoopPreview(event.currentTarget); }}
      />
      <button
        className="loop-preview__button"
        type="button"
        onClick={togglePreview}
        disabled={!product.previewAvailable}
        aria-label={`${isPlaying ? "Pause" : isLoading ? "Cancel" : "Play"} ${product.title} preview`}
        aria-pressed={isPlaying}
      >
        <span className="loop-preview__icon" aria-hidden="true">{isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}</span>
      </button>
      <div className="loop-preview__status">
        <span className="loop-preview__message" aria-live="polite">{previewMessage}</span>
        {product.previewAvailable ? (
          <span
            className="loop-preview__track"
            role="progressbar"
            aria-label={`${product.title} preview progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            style={{ "--preview-progress": `${progress}%` } as React.CSSProperties}
          />
        ) : (
          <span className="loop-preview__track loop-preview__track--unavailable" aria-hidden="true" />
        )}
      </div>
      <span className="loop-preview__duration">{product.duration}</span>
    </div>
  );
}
