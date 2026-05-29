import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider, createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { HomePage } from './routes/HomePage';

type ThemeMode = 'system' | 'light' | 'dark';

const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  ),
  notFoundComponent: () => (
    <main className="page">
      <section className="empty-state">
        <p className="eyebrow">404</p>
        <h1>That touchline is empty.</h1>
        <Link to="/" className="text-link">Back to the matrix</Link>
      </section>
    </main>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomeRoute,
});

const routeTree = rootRoute.addChildren([indexRoute]);
const queryClient = new QueryClient();

export function createAppRouter() {
  return createRouter({ routeTree });
}

export const router = createAppRouter();

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  return <RouterProvider router={router} />;
}

function HomeRoute() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => getStoredThemeMode());

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.themeMode = themeMode;

    if (themeMode === 'system') {
      root.removeAttribute('data-theme');
      localStorage.removeItem('theme-mode');
      return;
    }

    root.dataset.theme = themeMode;
    localStorage.setItem('theme-mode', themeMode);
  }, [themeMode]);

  return <HomePage themeMode={themeMode} onThemeToggle={() => setThemeMode(nextThemeMode)} />;
}

function getStoredThemeMode(): ThemeMode {
  const stored = localStorage.getItem('theme-mode');
  if (stored === 'light' || stored === 'dark') return stored;
  return 'system';
}

function nextThemeMode(current: ThemeMode): ThemeMode {
  if (current === 'system') return 'light';
  if (current === 'light') return 'dark';
  return 'system';
}
