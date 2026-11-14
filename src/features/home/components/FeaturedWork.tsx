import Image from "next/image";
import { featuredWork } from "../data/featuredWork";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";

export function FeaturedWork() {
  const content = homeCopy.work;

  return (
    <section className="featured-work" aria-labelledby="featured-work-title">
      <div className="site-container">
        <SectionIntro id="featured-work-title" eyebrow={content.eyebrow} heading={content.heading} description={content.description} className="featured-work__intro" />
        <div className="featured-work__grid">
          {featuredWork.map((item, index) => (
            <article key={item.id} className={`work-tile work-tile--${item.visualTone} work-tile--${index + 1}`}>
              <div className="work-tile__image-wrap">
                <Image
                  src={item.image}
                  alt="Temporary guitar visual for a future selected-work image"
                  fill
                  sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 34vw"
                  className="work-tile__image"
                />
                <span className="work-tile__number">0{index + 1}</span>
              </div>
              <div className="work-tile__caption">
                <h3>{item.title}</h3>
                <span>Creative work · placeholder</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
