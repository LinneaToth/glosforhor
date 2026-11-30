import { useEffect, useState } from 'react';

/**
 * Minimal hash-router. GitHub Pages saknar stöd för SPA-omskrivningar,
 * så adresser ser ut som …/glosforhor/#/arkiv.
 */
export type Route =
  | { name: 'home' }
  | { name: 'archive' }
  | { name: 'quiz'; weekId: string }
  | { name: 'notFound' };

export const paths = {
  home: () => '#/',
  archive: () => '#/arkiv',
  quiz: (weekId: string) => `#/vecka/${weekId}`,
};

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, '') || '/';
  if (path === '/') return { name: 'home' };
  if (path === '/arkiv') return { name: 'archive' };
  const quiz = path.match(/^\/vecka\/([\w-]+)$/);
  if (quiz) return { name: 'quiz', weekId: quiz[1] };
  return { name: 'notFound' };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
