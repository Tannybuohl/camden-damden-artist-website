import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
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

interface MusicPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function MusicPage({ onNavigate }: MusicPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftColumnTracks = HEARTS_IN_MISSOULA_ALBUM.tracks.slice(0, 6);
  const rightColumnTracks = HEARTS_IN_MISSOULA_ALBUM.tracks.slice(6, 12);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.music-hero-item', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.music-reveal').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.from('.embed-track-card', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.embed-tracks-grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const streamingPlatforms = VERIFIED_PLATFORMS.filter((p) =>
    ['bandlab', 'soundcloud', 'reverbnation'].includes(p.id)
  );

  return (
    <div ref={rootRef}>
      {/* Section 1: Music Page Header & Newest Track */}
      <section className="border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-12 gap-gutter-xl items-end">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="music-hero-item font-label text-label-md text-on-surface-variant uppercase">
              Discography &amp; Track Archive
            </span>
            <h1 className="music-hero-item font-display text-display-xl text-on-surface">
              MUSIC
            </h1>
            <p className="music-hero-item font-body text-body-lg text-on-surface-variant max-w-prose">
              39 tracks on BandLab, 8 tracks on SoundCloud, and the 12-track album Hearts in
              Missoula — spanning Rock, Funk, Metal, and Other.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5 music-hero-item">
            <article className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-on-surface-variant uppercase">
                  Newest Track
                </span>
                <span className="font-label text-label-md text-on-surface tabular-nums">
                  {NEWEST_TRACK.releaseDate}
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {NEWEST_TRACK.title}
                </h2>
                <a
                  href={NEWEST_TRACK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-primary text-on-primary font-label text-label-md hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>BandLab</span>
                </a>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Latest single published on BandLab ({ARTIST_PROFILE.handle}).
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Album — Hearts in Missoula */}
      <section className="music-reveal bg-surface-container-low border-b border-outline-variant">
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
                Released {HEARTS_IN_MISSOULA_ALBUM.releaseDate}
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                Genre: {HEARTS_IN_MISSOULA_ALBUM.genre}
              </span>
            </div>

            <h2 className="font-headline text-display-lg text-on-surface">
              {HEARTS_IN_MISSOULA_ALBUM.title}
            </h2>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Full 12-track Rock release featuring the monochrome “TRINITY” mushroom-cloud artwork.
              Available as a free download.
            </p>

            <div className="grid grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Release Date
                </span>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  {HEARTS_IN_MISSOULA_ALBUM.releaseDate}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">Format</span>
                <span className="font-title text-title-md text-on-surface">
                  {HEARTS_IN_MISSOULA_ALBUM.format}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">Length</span>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  {HEARTS_IN_MISSOULA_ALBUM.trackCount} Tracks
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Album Tracklist (12 Exact Verified Titles) */}
      <section className="music-reveal border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-lg">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Hearts in Missoula — Tracklist
            </h2>
            <span className="font-label text-label-md text-on-surface-variant tabular-nums">
              12 Tracks · {HEARTS_IN_MISSOULA_ALBUM.releaseDate}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {[leftColumnTracks, rightColumnTracks].map((column, colIdx) => (
              <ul
                key={colIdx}
                className="divide-y divide-outline-variant border-y border-outline-variant bg-surface-container-low rounded px-gutter-lg"
              >
                {column.map((track) => (
                  <li
                    key={track.number}
                    className="py-gutter-md flex items-center justify-between gap-gutter-md"
                  >
                    <div className="flex items-center gap-gutter-md min-w-0">
                      <span className="font-label text-label-md text-on-surface-variant tabular-nums w-6 shrink-0">
                        {track.number}
                      </span>
                      <span className="font-title text-title-md text-on-surface truncate">
                        {track.title}
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-on-surface-variant shrink-0">
                      {track.album}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Top 10 Tracks on BandLab — Real BandLab Embeds */}
      <section className="music-reveal bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-lg">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Top Tracks on BandLab
            </h2>
            <span className="font-label text-label-md text-on-surface-variant tabular-nums">
              2,236 Total Plays · 39 Tracks
            </span>
          </div>

          <div className="embed-tracks-grid grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            {TOP_TRACKS.map((track) => (
              <article
                key={track.id}
                className="embed-track-card bg-surface border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <span className="font-label text-label-md text-on-surface-variant tabular-nums w-6 shrink-0">
                      {track.rank}
                    </span>
                    <ResilientImage
                      src={track.coverUrl}
                      alt={`${track.title} cover art`}
                      variant="portrait"
                      className="w-12 h-12 rounded-sm object-cover border border-outline-variant shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-title text-title-lg text-on-surface truncate">
                        {track.title}
                      </h3>
                      <p className="font-label text-label-sm text-on-surface-variant tabular-nums">
                        {track.duration}
                        {track.note ? ` · ${track.note}` : ''}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-secondary-container text-on-secondary-container border border-outline-variant font-label text-label-md tabular-nums shrink-0">
                    {track.plays} plays
                  </span>
                </div>

                <BandLabEmbed revisionId={track.revisionId} title={track.title} height={152} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Streaming Archives (BandLab, SoundCloud, ReverbNation) */}
      <section className="music-reveal border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-on-surface">Where to Listen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {streamingPlatforms.map((platform) => (
              <article
                key={platform.id}
                className="h-full bg-surface-container border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <header className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-2.5">
                    <PlatformIcon platform={platform.id} className="w-5 h-5 text-primary shrink-0" />
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {platform.name}
                    </h3>
                  </div>
                  <p className="font-label text-label-md text-on-surface-variant tabular-nums">
                    {platform.summary}
                  </p>
                </header>
                <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                  {platform.detailCopy}
                </p>
                <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-label-lg text-on-surface underline decoration-primary underline-offset-4 hover:text-primary transition-colors duration-state-change"
                  >
                    {platform.actionLabel}
                  </a>
                  <ArrowUpRight className="w-5 h-5 text-primary" aria-hidden="true" />
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Sonic Profile Summary */}
      <section className="music-reveal bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-12 gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              Rock / Funk / Metal / Other — Guitar-First Lo-Fi
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-balance">
              Recorded by a Guitarist, Songwriter, and Bass Player based in Missoula, MT, USA.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-surface-container-low text-on-surface font-body text-label-lg border border-on-surface/30 hover:bg-surface-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Read About &amp; Influences
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
