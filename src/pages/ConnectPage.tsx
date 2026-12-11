import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { PlatformIcon } from '../components/PlatformIcon';
import { ARTIST_PROFILE, VERIFIED_PLATFORMS, type PageRoute } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

interface ConnectPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ConnectPage({ onNavigate }: ConnectPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.connect-hero-item', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.connect-reveal').forEach((section) => {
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

  const musicPlatforms = VERIFIED_PLATFORMS.filter((p) =>
    ['bandlab', 'soundcloud', 'reverbnation'].includes(p.id)
  );

  return (
    <div ref={rootRef}>
      {/* Section 1: Connect Header */}
      <section className="border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-md">
          <span className="connect-hero-item font-label text-label-md text-on-surface-variant uppercase">
            Verified Links &amp; Direct Contact
          </span>
          <h1 className="connect-hero-item font-display text-display-xl text-on-surface">
            CONNECT
          </h1>
          <p className="connect-hero-item font-body text-body-lg text-on-surface-variant max-w-prose">
            Find camden damden ({ARTIST_PROFILE.handle}) across his five verified platforms from{' '}
            {ARTIST_PROFILE.location}.
          </p>
        </div>
      </section>

      {/* Section 2: No Public Email Notice */}
      <section className="connect-reveal bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section">
          <article className="bg-primary-container border border-primary/40 rounded p-gutter-lg lg:p-gutter-xl grid grid-cols-12 gap-gutter-lg items-center">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <Info className="w-5 h-5 text-on-primary-container" aria-hidden="true" />
                <span className="font-label text-label-md text-on-primary-container uppercase">
                  Contact Note
                </span>
              </div>
              <h2 className="font-headline text-headline-lg text-on-primary-container">
                No Public Email Address
              </h2>
              <p className="font-body text-body-lg text-on-primary-container max-w-prose">
                There is no public booking or contact email for camden damden. To reach him
                directly, send a message via Instagram ({ARTIST_PROFILE.instagramHandle}) or
                Facebook ({ARTIST_PROFILE.facebookHandle}).
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-gutter-md">
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-primary text-on-primary font-body text-label-lg border border-on-primary/20 hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <PlatformIcon platform="instagram" className="w-4 h-4" />
                <span>Message on Instagram</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Section 3: Direct Social Channels (Instagram & Facebook) */}
      <section className="connect-reveal border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Direct Social Channels
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full bg-surface-container border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant uppercase">
                  Direct Contact
                </span>
                <div className="flex items-center gap-3">
                  <PlatformIcon platform="instagram" className="w-7 h-7 text-primary shrink-0" />
                  <h3 className="font-headline text-display-lg text-on-surface">Instagram</h3>
                </div>
                <p className="font-label text-label-md text-on-surface-variant">
                  {ARTIST_PROFILE.instagramHandle}
                </p>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">
                Primary social handle for reaching camden damden directly.
              </p>
              <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-4">
                <a
                  href={ARTIST_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-label-lg text-on-surface underline decoration-primary underline-offset-4 hover:text-primary transition-colors duration-state-change"
                >
                  Open {ARTIST_PROFILE.instagramHandle}
                </a>
                <ArrowUpRight className="w-5 h-5 text-primary" aria-hidden="true" />
              </footer>
            </article>

            <article className="h-full bg-surface-container border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant uppercase">
                  Direct Contact
                </span>
                <div className="flex items-center gap-3">
                  <PlatformIcon platform="facebook" className="w-7 h-7 text-primary shrink-0" />
                  <h3 className="font-headline text-display-lg text-on-surface">Facebook</h3>
                </div>
                <p className="font-label text-label-md text-on-surface-variant">
                  facebook.com/{ARTIST_PROFILE.facebookHandle}
                </p>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">
                Verified Facebook profile for camden damden.
              </p>
              <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-4">
                <a
                  href={ARTIST_PROFILE.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-label-lg text-on-surface underline decoration-primary underline-offset-4 hover:text-primary transition-colors duration-state-change"
                >
                  Open Facebook
                </a>
                <ArrowUpRight className="w-5 h-5 text-primary" aria-hidden="true" />
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Section 4: Audio & Music Platforms (BandLab, SoundCloud, ReverbNation) */}
      <section className="connect-reveal bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-on-surface">Music Platforms</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {musicPlatforms.map((platform) => (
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
                <p className="font-body text-body-md text-on-surface-variant tabular-nums text-balance">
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

      {/* Section 5: Verified Presence Note */}
      <section className="connect-reveal border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section">
          <div className="bg-surface-container border border-outline-variant rounded p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-lg text-on-surface">
                Verified Platforms Only
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                camden damden is active only on BandLab, Instagram, Facebook, SoundCloud, and
                ReverbNation.
              </p>
            </div>
            <span className="font-label text-label-md text-on-surface-variant">
              {ARTIST_PROFILE.location}
            </span>
          </div>
        </div>
      </section>

      {/* Section 6: Explore Music & Story */}
      <section className="connect-reveal bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate('music')}
            className="text-left bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex items-center justify-between hover:bg-surface-container hover:border-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-on-surface">Browse Music</span>
              <span className="font-body text-body-md text-on-surface-variant">
                Hearts in Missoula (12 tracks) &amp; Top Tracks
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-left bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex items-center justify-between hover:bg-surface-container hover:border-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-on-surface">Read About</span>
              <span className="font-body text-body-md text-on-surface-variant">
                Dallesport roots, Missoula life &amp; influences
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
