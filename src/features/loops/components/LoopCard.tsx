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
    <article className="overflow-hidden border border-[#E5E2DD] bg-[#FFFFFF] text-[#111111] rounded-lg">
      <Link
        className={`relative block aspect-[4/3] overflow-hidden bg-[#F2F1EE]`}
        href={href}
        aria-label={`View ${product.title}`}>
        <Image
          src={product.artwork}
          alt=""
          fill
          unoptimized={typeof product.artwork === "string"}
          sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 28vw"
          className="object-cover rounded-lg"
        />

        <span className="absolute left-4 top-4 bg-[#FAFAF8] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111111]">
          GUITAR LOOP&nbsp; / &nbsp;{product.id.slice(-3)}
        </span>

        <span className="absolute right-4 top-4 bg-[#FAFAF8] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111111]">
          {product.format ?? "—"}
        </span>
      </Link>

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B66A3C]">
              Guitar loop
            </p>

            <h3 className="font-display text-lg leading-none text-[#111111] sm:text-3xl">
              {product.title}
            </h3>
          </div>

          <p className="shrink-0 pt-1 text-lg font-bold text-[#111111] sm:text-xl">
            {formatLoopPrice(product.price)}
          </p>
        </div>

        <dl
          className="mt-6 grid grid-cols-3 gap-3 border-b border-[#E5E2DD] pb-5"
          aria-label="Loop details">
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#77736F]">
              BPM
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#111111]">
              {product.bpm ?? "—"}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#77736F]">
              Key
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#111111]">
              {product.key ?? "—"}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#77736F]">
              Length
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#111111]">
              {product.duration}
            </dd>
          </div>
        </dl>

        <div className="border-b border-[#E5E2DD] py-3">
          <LoopPreviewPlayer product={product} />
        </div>

        <Link href={href}>
          <span className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#111111] px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-gray-600">
            Get this loop
            <ArrowUpRight aria-hidden="true" size={18} />
          </span>
        </Link>
      </div>
    </article>
  );
}
