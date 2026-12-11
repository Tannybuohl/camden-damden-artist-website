import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import type { PageRoute } from './data/catalog';
import { AboutPage } from './pages/AboutPage';
import { ConnectPage } from './pages/ConnectPage';
import { HomePage } from './pages/HomePage';
import { MusicPage } from './pages/MusicPage';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'Home — camden damden',
  music: 'Music — camden damden',
  about: 'About — camden damden',
  connect: 'Connect — camden damden',
};

function getRouteFromLocation(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'music' || hash === 'about' || hash === 'connect') {
    return hash;
  }
  const path = window.location.pathname.replace(/^\/+/, '').toLowerCase();
  if (path === 'music' || path === 'about' || path === 'connect') {
    return path;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getRouteFromLocation);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const handleHashOrPop = () => {
      setRoute(getRouteFromLocation());
    };
    window.addEventListener('hashchange', handleHashOrPop);
    window.addEventListener('popstate', handleHashOrPop);
    return () => {
      window.removeEventListener('hashchange', handleHashOrPop);
      window.removeEventListener('popstate', handleHashOrPop);
    };
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout currentRoute={route} onNavigate={navigate}>
      {route === 'home' && <HomePage onNavigate={navigate} />}
      {route === 'music' && <MusicPage onNavigate={navigate} />}
      {route === 'about' && <AboutPage />}
      {route === 'connect' && <ConnectPage onNavigate={navigate} />}
    </Layout>
  );
}
