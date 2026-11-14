import Image from "next/image";
import Link from "next/link";
import guitarArtwork from "@/images/hero_image_1.png";
import { artistProfile } from "@/features/artist";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";

export function ArtistCorner() {
  const content = homeCopy.artistCorner;

  return (
    <section className="editorial-section artist-corner" aria-labelledby="artist-corner-title">
      <div className="site-container editorial-section__grid editorial-section__grid--reverse">
        <div className="editorial-section__copy">
          <SectionIntro
            id="artist-corner-title"
            eyebrow={content.eyebrow}
            heading={content.heading}
            description={artistProfile.cornerIntroduction}
          />
          <Link className="button button-primary" href="/artist-corner">
            {content.cta} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <figure className="artist-visual artist-visual--corner">
          <Image
            src={guitarArtwork}
            alt="Black electric guitar, an illustrative detail for the artist's corner"
            fill
            sizes="(max-width: 800px) 90vw, 46vw"
            className="artist-visual__image artist-visual__image--detail"
          />
          <div className="artist-visual__wordmark" aria-hidden="true"><span>STRINGS</span><span>SOUND</span><span>STORY</span></div>
          <figcaption className="artist-visual__caption">A visual placeholder · artist story coming soon</figcaption>
        </figure>
      </div>
    </section>
  );
}
