import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildProductPath } from "@/lib/product-url";
import type { Tutorial } from "../types/tutorial";
import { formatTutorialPrice } from "../utils/tutorials";

type TutorialCardProps = { tutorial: Tutorial };

export function TutorialCard({ tutorial }: TutorialCardProps) {
  const href = buildProductPath("tutorial", tutorial.title, tutorial.id);

  return (
    <article className="grid grid-cols-1 gap-5 sm:grid-cols-[minmax(180px,28%)_1fr] sm:gap-7 lg:grid-cols-[minmax(220px,28%)_1fr] lg:gap-10">
      <Link
        className="group relative aspect-[4/3] overflow-hidden bg-[#F2F1EE] sm:aspect-[4/3]"
        href={href}
        aria-label={`View ${tutorial.title}`}>
        <Image
          src={tutorial.thumbnail}
          alt=""
          fill
          sizes="(max-width: 720px) 90vw, 28vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-[#111111]/65 to-transparent px-4 pb-4 pt-10 text-xs font-semibold tracking-wide text-white">
          <span>Illustrative image</span>
          <span>{tutorial.duration}</span>
        </span>
      </Link>

      <div className="flex min-w-0 flex-col justify-between gap-8 py-1 sm:py-2">
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#B66A3C]">
              {tutorial.skillLevel} lesson
            </p>

            <h3 className="font-display text-2xl font-bold leading-tight text-[#111111] sm:text-3xl lg:text-4xl">
              {tutorial.title}
            </h3>
          </div>

          <p className="shrink-0 text-lg font-bold text-[#111111] sm:text-xl">
            {formatTutorialPrice(tutorial.price)}
          </p>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <span className="text-sm text-[#77736F]">
            {tutorial.skillLevel}
            <span aria-hidden="true" className="mx-2 text-[#B66A3C]">
              ·
            </span>
            {tutorial.duration}
          </span>

          <Link
            href={href}>
            <span className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#111111] px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-gray-600">
              View lesson
              <ArrowUpRight aria-hidden="true" size={18} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
