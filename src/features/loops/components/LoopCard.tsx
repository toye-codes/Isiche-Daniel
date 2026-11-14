"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { claimLoopPreview, releaseLoopPreview } from "../services/loopPreviewManager";
import type { LoopProduct } from "../types/loop";

type LoopCardProps = { product: LoopProduct };

export function LoopCard({ product }: LoopCardProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      releaseLoopPreview(audio);
    }
  }, []);

  const togglePreview = async () => {
    const audio = audioRef.current;
    if (!audio || !product.previewUrl) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setHasError(false);
    setIsLoading(true);
    claimLoopPreview(audio);

    try {
      await audio.play();
    } catch {
      setIsLoading(false);
      setIsPlaying(false);
      setHasError(true);
      releaseLoopPreview(audio);
    }
  };

  const updateProgress = (audio: HTMLAudioElement) => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setProgress((audio.currentTime / audio.duration) * 100);
    }
  };

  const previewMessage = !product.previewUrl
    ? "Preview coming soon"
    : hasError
      ? "Preview unavailable"
      : isLoading
        ? "Loading preview"
        : isPlaying
          ? "Playing preview"
          : "Preview ready";

  return (
    <article className="loop-card">
      <Link
        className={`loop-card__artwork loop-card__artwork--${product.artworkTone}`}
        href={`/loopstore/${product.slug}`}
        aria-label={`View ${product.title}`}
      >
        <Image
          src={product.artwork}
          alt=""
          fill
          sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 28vw"
          className="loop-card__image"
        />
        <span className="artwork-index">GUITAR LOOP&nbsp; / &nbsp;{product.id.slice(-3)}</span>
        <span className="loop-card__format">{product.format}</span>
      </Link>

      <div className="loop-card__content">
        <div className="loop-card__title-row">
          <div>
            <p className="eyebrow loop-card__eyebrow">Guitar loop</p>
            <h3 className="text-subheading loop-card__title">{product.title}</h3>
          </div>
          <p className="loop-card__price">₦{product.price.toLocaleString("en-NG")}</p>
        </div>

        <dl className="loop-card__metadata" aria-label="Loop details">
          <div><dt>BPM</dt><dd>{product.bpm}</dd></div>
          <div><dt>Key</dt><dd>{product.key}</dd></div>
          <div><dt>Length</dt><dd>{product.duration}</dd></div>
        </dl>

        <div className="loop-preview">
          <audio
            ref={audioRef}
            src={product.previewUrl ?? undefined}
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
            disabled={!product.previewUrl}
            aria-label={`${isPlaying ? "Pause" : "Play"} ${product.title} preview`}
            aria-pressed={isPlaying}
          >
            <span className="loop-preview__icon" aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
          </button>
          <div className="loop-preview__status">
            <span className="loop-preview__message" aria-live="polite">{previewMessage}</span>
            {product.previewUrl ? (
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

        <Link className="button button-primary loop-card__cta" href={`/loopstore/${product.slug}`}>
          Get this loop <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
