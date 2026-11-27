import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Tutorial } from "../types/tutorial";
import { formatTutorialPrice } from "../utils/tutorials";

type TutorialCardProps = { tutorial: Tutorial };

export function TutorialCard({ tutorial }: TutorialCardProps) {
  return (
    <article className="tutorial-card">
      <Link
        className="tutorial-card__thumbnail"
        href={`/tutorials/${tutorial.slug}`}
        aria-label={`View ${tutorial.title}`}
      >
        <Image
          src={tutorial.thumbnail}
          alt=""
          fill
          sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 40vw"
          className="tutorial-card__image"
        />
        <span className="tutorial-card__thumbnail-label">LESSON PREVIEW</span>
        <span className="tutorial-card__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false"><path d="M9 6.5v11l9-5.5-9-5.5Z" fill="currentColor" /></svg>
        </span>
        <span className="tutorial-card__length">{tutorial.duration}</span>
      </Link>

      <div className="tutorial-card__content">
        <div className="tutorial-card__title-row">
          <div>
            <p className="eyebrow tutorial-card__eyebrow">{tutorial.skillLevel} lesson</p>
            <h3 className="text-subheading tutorial-card__title">{tutorial.title}</h3>
          </div>
          <p className="tutorial-card__price">{formatTutorialPrice(tutorial.price)}</p>
        </div>
        <div className="tutorial-card__footer">
          <span className="tutorial-card__meta">{tutorial.skillLevel} <span aria-hidden="true">·</span> {tutorial.duration}</span>
          <Link className="button button-primary tutorial-card__cta" href={`/tutorials/${tutorial.slug}`}>
            View lesson <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
