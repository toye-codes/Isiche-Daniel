"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildProductPath } from "@/lib/product-url";
import type { LoopProduct } from "../types/loop";
import { LoopPreviewPlayer } from "./LoopPreviewPlayer";
import { formatLoopPrice } from "../utils/loops";

type LoopCardProps = { product: LoopProduct };

export function LoopCard({ product }: LoopCardProps) {
  const href = buildProductPath("loop", product.title, product.id);
  return (
    <article className="loop-card">
      <Link
        className={`loop-card__artwork loop-card__artwork--${product.artworkTone}`}
        href={href}
        aria-label={`View ${product.title}`}
      >
        <Image
          src={product.artwork}
          alt=""
          fill
          unoptimized={typeof product.artwork === "string"}
          sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 28vw"
          className="loop-card__image"
        />
        <span className="artwork-index">GUITAR LOOP&nbsp; / &nbsp;{product.id.slice(-3)}</span>
          <span className="loop-card__format">{product.format ?? "—"}</span>
      </Link>

      <div className="loop-card__content">
        <div className="loop-card__title-row">
          <div>
            <p className="eyebrow loop-card__eyebrow">Guitar loop</p>
            <h3 className="text-subheading loop-card__title">{product.title}</h3>
          </div>
          <p className="loop-card__price">{formatLoopPrice(product.price)}</p>
        </div>

        <dl className="loop-card__metadata" aria-label="Loop details">
          <div><dt>BPM</dt><dd>{product.bpm ?? "—"}</dd></div>
          <div><dt>Key</dt><dd>{product.key ?? "—"}</dd></div>
          <div><dt>Length</dt><dd>{product.duration}</dd></div>
        </dl>

        <LoopPreviewPlayer product={product} />

        <Link className="button button-primary loop-card__cta" href={href}>
          Get this loop <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  );
}
