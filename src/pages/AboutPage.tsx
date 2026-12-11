import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ResilientImage } from '../components/ResilientImage';
import {
  ARCHIVE_MILESTONES,
  ARTIST_IMAGES,
  ARTIST_PROFILE,
  GENRES,
  INFLUENCES,
  TALENTS,
} from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

const INFLUENCE_NOTES: Record<(typeof INFLUENCES)[number], string> = {
  Primus: 'Polyrhythmic bass grooves and eccentric fretwork reflected in his Funk and Rock tracks.',
  'System Of A Down': 'Angular stop-start metal riffing and sudden dynamic shifts.',
  Tool: 'Odd-meter guitar patterns and dark, hypnotic rhythmic tension.',
  Korn: 'Heavy low-end drop-tuned groove and raw, percussive crunch.',
  Slayer: 'Fast, aggressive down-picked metal passages across his heavier BandLab cuts.',
  'Elvis Presley': 'Classic American rock-and-roll phrasing and melodic storytelling.',
  Ghost: 'Theatrical hard-rock hooks paired with vintage analog warmth.',
  'Victor Wooten': 'Harmonic bass phrasing and thumb-driven rhythmic discipline.',
};

export function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedInfluence, setSelectedInfluence] = useState<(typeof INFLUENCES)[number] | null>(
    null
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-hero-item', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.about-reveal').forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Section 1: Editorial Portrait & Bio */}
      <section className="border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-12 gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-5 about-hero-item">
            <figure className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm">
              <ResilientImage
                src={ARTIST_IMAGES.portrait}
                alt="Sepia portrait of camden damden"
                variant="portrait"
                className="w-full aspect-square object-cover rounded-sm border border-outline-variant"
              />
              <figcaption className="font-label text-label-md text-on-surface-variant pt-gutter-xs">
                {ARTIST_PROFILE.name} · {ARTIST_PROFILE.handle}
              </figcaption>
            </figure>
          </div>
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
            <span className="about-hero-item font-label text-label-md text-on-surface-variant uppercase">
              Artist Profile
            </span>
            <h1 className="about-hero-item font-display text-display-xl text-on-surface text-balance">
              ABOUT CAMDEN
            </h1>
            <blockquote className="about-hero-item bg-surface-container-low border border-outline-variant rounded p-gutter-lg">
              <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
                “{ARTIST_PROFILE.quote}”
              </p>
            </blockquote>
            <p className="about-hero-item font-label text-label-md text-on-surface-variant">
              Lo-fi rock guitarist · {ARTIST_PROFILE.location} · BandLab member since{' '}
              {ARTIST_PROFILE.memberSince}
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Roots & Missoula Geography */}
      <section className="about-reveal bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-12 gap-gutter-xl">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="font-headline text-headline-lg text-on-surface">
              From Dallesport, WA to Missoula, MT
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <article className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant uppercase">
                Origin
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">Dallesport, WA</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                camden damden&apos;s roots trace back to Dallesport, Washington, before relocating
                to western Montana.
              </p>
            </article>

            <article className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant uppercase">
                Home Base
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">
                {ARTIST_PROFILE.location}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Now based in Missoula, Montana — his catalog and album “Hearts in Missoula” are
                full of Missoula references.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Craft, Genres & Talents */}
      <section className="about-reveal border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-12 gap-gutter-xl">
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Guitar-First Lo-Fi Home Recordings
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Every track is built around raw, unpolished home-recorded guitar work, documented
              directly on BandLab across 39 published tracks and 2,236 plays.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-on-surface-variant uppercase">
                Genres
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                {GENRES.map((genre) => (
                  <span
                    key={genre}
                    className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container border border-primary/30 font-label text-label-md"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-on-surface-variant uppercase">
                Talents
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                {TALENTS.map((talent) => (
                  <span
                    key={talent}
                    className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-secondary-container text-on-secondary-container border border-outline-variant font-label text-label-md"
                  >
                    {talent}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Influences */}
      <section className="about-reveal bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-lg">
            <h2 className="font-headline text-headline-lg text-on-surface">Influences</h2>
            <span className="font-label text-label-md text-on-surface-variant">
              Heavy riffs, bass grooves &amp; classic rock
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
            {INFLUENCES.map((artist) => {
              const isSelected = selectedInfluence === artist;
              return (
                <button
                  key={artist}
                  type="button"
                  onClick={() =>
                    setSelectedInfluence((prev) => (prev === artist ? null : artist))
                  }
                  aria-pressed={isSelected}
                  className={`text-left border rounded p-gutter-lg font-headline text-headline-md transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? 'bg-primary-container border-primary text-on-primary-container'
                      : 'bg-surface border-outline-variant text-on-surface hover:border-primary hover:bg-surface-container'
                  }`}
                >
                  {artist}
                </button>
              );
            })}
          </div>

          {selectedInfluence && (
            <div className="bg-surface border border-outline-variant rounded p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-md text-primary uppercase">
                  {selectedInfluence}
                </span>
                <p className="font-body text-body-md text-on-surface mt-1">
                  {INFLUENCE_NOTES[selectedInfluence]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInfluence(null)}
                className="font-label text-label-md text-on-surface-variant hover:text-on-surface underline underline-offset-4 shrink-0 cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Section 5: The "Queen Alienator" / @qu33n_alienator Motif */}
      <section className="about-reveal border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section">
          <article className="bg-surface-container border border-outline-variant rounded p-gutter-lg lg:p-gutter-xl grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-12 lg:col-span-4">
              <span className="font-label text-label-md text-on-surface-variant uppercase">
                Handle &amp; Persona
              </span>
              <h2 className="font-headline text-display-lg text-on-surface mt-gutter-xs break-words">
                {ARTIST_PROFILE.handle}
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-on-surface">
                The “Queen Alienator” Motif
              </h3>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
                Across BandLab, camden damden records and publishes under the handle @qu33n_alienator
                — the “Queen Alienator” moniker that anchors his 39-track lo-fi archive since
                8 Jan 2018.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Section 6: Verified Timeline */}
      <section className="about-reveal bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-on-surface">Archive Milestones</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {ARCHIVE_MILESTONES.map((milestone) => (
              <div
                key={milestone.title}
                className="bg-surface border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                  {milestone.date}
                </span>
                <span className="font-title text-title-lg text-on-surface">
                  {milestone.title}
                </span>
                <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                  {milestone.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
