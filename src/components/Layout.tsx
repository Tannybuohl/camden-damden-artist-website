import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { ARTIST_PROFILE, type PageRoute } from '../data/catalog';
import { PlatformIcon } from './PlatformIcon';

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  children: ReactNode;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'music', label: 'Music' },
  { route: 'about', label: 'About' },
  { route: 'connect', label: 'Connect' },
];

export function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      {/* Shared Header */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-md lg:py-gutter-lg flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-baseline gap-gutter-md text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm cursor-pointer"
          >
            <span className="font-headline text-headline-md text-on-surface tracking-tight">
              {ARTIST_PROFILE.name}
            </span>
            <span className="hidden sm:inline font-label text-label-md text-on-surface-variant">
              {ARTIST_PROFILE.handle}
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-gutter-xl">
              {NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.route)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`font-body text-label-lg whitespace-nowrap shrink-0 pb-gutter-xs transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary cursor-pointer ${
                        isActive
                          ? 'text-on-surface border-b-2 border-primary'
                          : 'text-on-surface-variant hover:text-on-surface border-b-2 border-transparent'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={ARTIST_PROFILE.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body text-label-lg border border-on-primary/20 hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <PlatformIcon platform="bandlab" className="w-4 h-4" />
              <span>Listen on BandLab</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-outline-variant bg-surface-container-low px-4 sm:px-8 py-gutter-md flex flex-col gap-gutter-md">
            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col gap-gutter-sm">
                {NAV_ITEMS.map((item) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <li key={item.route}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.route)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full text-left px-gutter-md py-gutter-sm rounded-sm font-body text-label-lg transition-colors duration-state-change cursor-pointer ${
                          isActive
                            ? 'bg-surface-container text-on-surface border border-primary/40'
                            : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <a
              href={ARTIST_PROFILE.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body text-label-lg border border-on-primary/20 hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change"
            >
              <PlatformIcon platform="bandlab" className="w-4 h-4" />
              <span>Listen on BandLab</span>
            </a>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {children}
      </main>

      {/* Shared Footer */}
      <footer className="bg-surface-container border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-page-margin py-gutter-xl flex flex-wrap items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-md text-on-surface">
              {ARTIST_PROFILE.name}
            </span>
            <span className="font-label text-label-md text-on-surface-variant tabular-nums">
              {ARTIST_PROFILE.handle} · {ARTIST_PROFILE.location} · Member since{' '}
              {ARTIST_PROFILE.memberSince}
            </span>
          </div>
          <div className="flex items-center gap-gutter-xl">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`font-body text-label-lg transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? 'text-on-surface hover:text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
