import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown, ChevronUp, Play } from 'lucide-react';
import { BandLabEmbed } from '../components/BandLabEmbed';
import { PlatformIcon } from '../components/PlatformIcon';
import { ResilientImage } from '../components/ResilientImage';
import {
  ARTIST_IMAGES,
  ARTIST_PROFILE,
  HEARTS_IN_MISSOULA_ALBUM,
  NEWEST_TRACK,
  TOP_TRACKS,
  VERIFIED_PLATFORMS,
  type PageRoute,
} from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [expandedTrackId, setExpandedTrackId] = useState<string | null>(TOP_TRACKS[0].id);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Hero portrait entrance & subtle scroll parallax
      gsap.from('.hero-portrait-frame', {
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-portrait-parallax', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Animated counters for 206 followers / 2,236 plays / 39 tracks
      const counterEls = gsap.utils.toArray<HTMLElement>('.stat-counter');
      counterEls.forEach((el) => {
        const target = Number(el.dataset.target ?? '0');
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: target,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.stats-strip',
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(proxy.val).toLocaleString('en-US');
          },
        });
      });

      // Scroll reveals on sections
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Staggered Top 10 rows
      gsap.from('.top-track-row', {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.top-tracks-list',
          start: 'top 85%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Section 1: Photographic Hero */}
      <section className="hero-section border-b border-outline-variant overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-12 gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="hero-stagger flex flex-wrap items-center gap-gutter-md">
              <span
                role="status"
                className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container border border-primary/30 font-label text-label-md"
              >
                {ARTIST_PROFILE.location}
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                {ARTIST_PROFILE.handle}
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                Rock / Funk / Metal / Other
              </span>
            </div>

            <h1 className="hero-stagger font-display text-display-xl text-on-surface uppercase tracking-tight text-balance">
              {ARTIST_PROFILE.displayName}
            </h1>

            <p className="hero-stagger font-body text-body-lg text-on-surface max-w-prose text-pretty">
              “{ARTIST_PROFILE.quote}”
            </p>

            <p className="hero-stagger font-label text-label-md text-on-surface-variant">
              {ARTIST_PROFILE.tagline}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href={ARTIST_PROFILE.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-primary text-on-primary font-body text-label-lg border border-on-primary/20 hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Stream 39 Tracks on BandLab</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('music')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-surface-container-low text-on-surface font-body text-label-lg border border-on-surface/30 hover:bg-surface-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Music &amp; Album
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 hero-portrait-frame">
            <figure className="hero-portrait-parallax bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm">
              <ResilientImage
                src={ARTIST_IMAGES.portrait}
                alt="Sepia portrait of lo-fi rock guitarist camden damden"
                variant="portrait"
                className="w-full aspect-square object-cover rounded-sm border border-outline-variant"
              />
              <figcaption className="flex items-center justify-between pt-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  BandLab Archive Portrait
                </span>
                <span className="font-label text-label-md text-on-surface tabular-nums">
                  Since {ARTIST_PROFILE.memberSince}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Section 2: BandLab Stats Strip */}
      <section className="stats-strip bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl grid grid-cols-2 md:grid-cols-4 gap-gutter-lg">
          {ARTIST_PROFILE.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-gutter-xs ${
                index < 3 ? 'md:border-r md:border-outline-variant md:pr-gutter-lg' : ''
              }`}
            >
              {stat.numericValue !== null ? (
                <span
                  data-target={stat.numericValue}
                  className="stat-counter font-headline text-display-lg text-on-surface tabular-nums"
                >
                  {stat.displayValue}
                </span>
              ) : (
                <span className="font-headline text-display-lg text-on-surface tabular-nums">
                  {stat.displayValue}
                </span>
              )}
              <span className="font-label text-label-md text-on-surface-variant">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Latest Track Spotlight */}
      <section className="reveal-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section">
          <article className="bg-surface-container border border-outline-variant rounded p-gutter-lg lg:p-gutter-xl grid grid-cols-12 gap-gutter-lg items-center">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full bg-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-label-md text-on-surface-variant uppercase">
                  {NEWEST_TRACK.subtitle}
                </span>
              </div>
              <h2 className="font-headline text-display-lg text-on-surface">
                {NEWEST_TRACK.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                The latest lo-fi rock single from Missoula guitarist camden damden, streaming now
                in his BandLab catalog.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-gutter-md">
              <a
                href={NEWEST_TRACK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-primary text-on-primary font-body text-label-lg border border-on-primary/20 hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Play on BandLab</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Section 4: Top Tracks with Verified BandLab Embeds */}
      <section className="reveal-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-12 gap-gutter-xl">
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-on-surface">Top Tracks</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Most-played recordings across BandLab, ranked by verified listener play counts. Select
              any track to open its BandLab player.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('music')}
              className="font-body text-label-lg text-on-surface underline decoration-primary underline-offset-4 hover:text-on-surface-variant transition-colors duration-state-change w-fit text-left cursor-pointer"
            >
              View all 10 embeds on Music →
            </button>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <ul className="top-tracks-list divide-y divide-outline-variant border-y border-outline-variant bg-surface-container-low rounded px-gutter-md sm:px-gutter-lg">
              {TOP_TRACKS.map((track) => {
                const isExpanded = expandedTrackId === track.id;
                return (
                  <li key={track.id} className="top-track-row py-gutter-md flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-md">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedTrackId((prev) => (prev === track.id ? null : track.id))
                        }
                        aria-expanded={isExpanded}
                        className="flex items-center gap-gutter-md min-w-0 flex-1 text-left group cursor-pointer"
                      >
                        <span className="font-label text-label-md text-on-surface-variant tabular-nums w-6 shrink-0">
                          {track.rank}
                        </span>
                        <ResilientImage
                          src={track.coverUrl}
                          alt={`${track.title} cover art`}
                          variant="portrait"
                          className="w-10 h-10 rounded-sm object-cover border border-outline-variant shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <span
                            className={`block font-title text-title-md truncate transition-colors duration-state-change ${
                              isExpanded
                                ? 'text-primary'
                                : 'text-on-surface group-hover:text-primary'
                            }`}
                          >
                            {track.title}
                          </span>
                          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                            {track.duration}
                            {track.note ? ` · ${track.note}` : ''}
                          </span>
                        </div>
                      </button>

                      <div className="flex items-center gap-gutter-sm shrink-0">
                        <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-secondary-container text-on-secondary-container border border-outline-variant font-label text-label-md tabular-nums">
                          {track.plays} plays
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedTrackId((prev) => (prev === track.id ? null : track.id))
                          }
                          aria-label={isExpanded ? `Hide ${track.title} player` : `Listen to ${track.title}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm border border-outline-variant bg-surface text-on-surface hover:border-primary font-label text-label-sm transition-colors duration-state-change cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide' : 'Embed'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <BandLabEmbed
                        revisionId={track.revisionId}
                        title={track.title}
                        height={152}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 5: Album Feature — Hearts in Missoula */}
      <section className="reveal-section bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-12 gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-5">
            <div className="bg-surface border border-outline-variant rounded p-gutter-md">
              <ResilientImage
                src={ARTIST_IMAGES.trinityAlbum}
                alt="Monochrome black-and-white TRINITY mushroom-cloud album cover for Hearts in Missoula"
                variant="album"
                className="w-full aspect-square object-cover rounded-sm border border-outline-variant"
              />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span
                role="status"
                className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container border border-primary/30 font-label text-label-md"
              >
                {HEARTS_IN_MISSOULA_ALBUM.format}
              </span>
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                {HEARTS_IN_MISSOULA_ALBUM.releaseDate} · {HEARTS_IN_MISSOULA_ALBUM.genre} ·{' '}
                {HEARTS_IN_MISSOULA_ALBUM.trackCount} Tracks
              </span>
            </div>

            <h2 className="font-headline text-display-lg text-on-surface">
              {HEARTS_IN_MISSOULA_ALBUM.title}
            </h2>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              {HEARTS_IN_MISSOULA_ALBUM.description}
            </p>

            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('music')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-primary text-on-primary font-body text-label-lg border border-on-primary/20 hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                Inspect 12-Track Album
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Verified Platforms Strip */}
      <section className="reveal-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-lg">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Verified Platforms
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('connect')}
              className="font-body text-label-lg text-on-surface underline decoration-primary underline-offset-4 hover:text-on-surface-variant transition-colors duration-state-change cursor-pointer"
            >
              All Connect details →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
            {VERIFIED_PLATFORMS.map((platform) => (
              <a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:bg-surface-container hover:border-primary transition-colors duration-state-change ease-state-change"
              >
                <header className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <PlatformIcon platform={platform.id} className="w-5 h-5 text-primary shrink-0" />
                    <h3 className="font-title text-title-lg text-on-surface truncate">
                      {platform.name}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
                </header>
                <p className="font-label text-label-md text-on-surface-variant tabular-nums">
                  {platform.summary}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
