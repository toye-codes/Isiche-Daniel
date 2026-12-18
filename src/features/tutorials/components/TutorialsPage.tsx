import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import { featuredTutorials } from "../data/featuredTutorials";
import { TutorialCard } from "./TutorialCard";

import clout_1 from "@/images/profile/clout_1.jpeg";

export function TutorialsPage() {
  const tutorials = featuredTutorials;

  return (
    <main className="bg-[#FAFAF8] text-[#111111]">
      {/* Hero */}
      <section className="relative isolate w-full overflow-hidden text-[#FAF7F0]">
        <Image
          src={clout_1}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Background overlays */}
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />

        {/* Decorative circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-48 h-96 w-96 rounded-full border border-white/15 sm:-right-20 sm:h-[600px] sm:w-[600px]"
        />

        <div className="relative z-10 mx-auto grid min-h-[520px] max-w-7xl items-center gap-10 px-4 py-14 sm:min-h-[580px] sm:px-6 sm:py-20 lg:min-h-[620px] lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          {/* Hero copy */}
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C9B6]">
              The Tutorials
            </p>

            <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Learn the Guitar. One Lesson at a Time.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Whether you&apos;re finding your footing or looking to refine your
              playing, explore practical guitar tutorials designed to help you
              understand, practise and develop your sound.
            </p>

            {/* Scroll indicator */}
            <a
              href="#tutorial-collection"
              className="group mt-10 inline-flex flex-col items-center gap-3"
              aria-label="Scroll down to explore the lessons">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                Explore the lessons
              </span>

              <span className="flex h-12 w-12 animate-pulse items-center justify-center rounded-full border border-white/40 bg-white/10 transition-colors duration-300 group-hover:border-[#B66A3C] group-hover:bg-[#B66A3C]">
                <ArrowDown
                  aria-hidden="true"
                  size={20}
                  className="animate-bounce text-white"
                />
              </span>
            </a>
          </div>

          {/* Featured visual */}
          <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-[#34251F] sm:min-h-[340px] lg:min-h-[380px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#80513E]/70 via-transparent to-black/50"
            />

            <span className="relative z-10 text-center text-5xl font-bold leading-[0.95] tracking-tight text-white/85 sm:text-6xl">
              LEARN
              <br />
              BY
              <br />
              <span className="italic text-[#E8C9B6]">PLAYING</span>
            </span>

            <span className="absolute bottom-5 left-5 z-10 text-[10px] font-semibold uppercase tracking-widest text-white/75">
              Lessons / {String(tutorials.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </section>

      {/* Tutorial collection */}
      <section
        id="tutorial-collection"
        className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid gap-5 md:grid-cols-2 md:items-end md:gap-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80513E]">
                Explore the lessons
              </p>

              <h2 className="mt-4 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Find Your Next Lesson.
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-[#77736F] sm:text-base md:justify-self-end">
              Explore tutorials covering different aspects of guitar playing and
              find a lesson that matches what you want to learn.
            </p>
          </div>

          {tutorials.length > 0 ? (
            <div className="flex flex-col gap-8">
              {tutorials.map((tutorial) => (
                <TutorialCard key={tutorial.id} tutorial={tutorial} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm leading-7 text-[#77736F] sm:text-base">
              There are no tutorials available right now. Please check back
              soon.
            </p>
          )}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#252321] text-[#FAF7F0]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-7 border-t border-white/15 pt-10 sm:pt-12 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
            <div className="max-w-2xl">
              <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Ready to Play Something New?
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                Find a tutorial, take your time with the lessons and keep
                building your skills one step at a time.
              </p>
            </div>

            <Link
              className="inline-flex w-fit items-center gap-5 rounded-full bg-[#80513E] px-7 py-4 text-xs font-semibold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-[#B66A3C]"
              href="#tutorial-collection">
              Explore the Tutorials
              <ArrowUp aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
