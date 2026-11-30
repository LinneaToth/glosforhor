import { AppShell } from './components/layout/AppShell';
import { useRoute, type Route } from './lib/router';
import { ArchivePage } from './pages/ArchivePage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { QuizPage } from './pages/QuizPage';

function renderRoute(route: Route) {
  switch (route.name) {
    case 'home':
      return <HomePage />;
    case 'archive':
      return <ArchivePage />;
    case 'quiz':
      return <QuizPage weekId={route.weekId} />;
    case 'notFound':
      return <NotFoundPage />;
  }
}

export default function App() {
  const route = useRoute();
  return <AppShell route={route}>{renderRoute(route)}</AppShell>;
}
