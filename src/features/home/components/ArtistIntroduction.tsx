import Image from "next/image";
import Link from "next/link";
import guitarArtwork from "@/images/hero_image_1.png";
import { artistProfile } from "@/features/artist";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";

export function ArtistIntroduction() {
  const content = homeCopy.introduction;

  return (
    <section className="editorial-section artist-introduction" aria-labelledby="artist-introduction-title">
      <div className="site-container editorial-section__grid">
        <figure className="artist-visual artist-visual--intro">
          <Image
            src={guitarArtwork}
            alt="Black electric guitar used as a temporary artist visual"
            fill
            sizes="(max-width: 800px) 90vw, 46vw"
            className="artist-visual__image"
          />
          <figcaption className="artist-visual__caption">Illustrative instrument image · replace with artist photography</figcaption>
          <span className="artist-visual__index" aria-hidden="true">A—01</span>
        </figure>

        <div className="editorial-section__copy">
          <SectionIntro
            id="artist-introduction-title"
            eyebrow={content.eyebrow}
            heading={content.heading}
            description={artistProfile.shortIntroduction}
          />
          <p className="artist-name-note">A closer look at {artistProfile.displayName}&apos;s musical world.</p>
          <Link className="button button-primary" href="/artist-corner">
            {content.cta} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
