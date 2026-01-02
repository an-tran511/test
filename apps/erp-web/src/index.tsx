import { theme } from '@/lib/mantine/theme';
import { routeTree } from '@/routeTree.gen';
import { MantineProvider } from '@mantine/core';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/index.css';
import { getContext } from '@/lib/tanstack-query/get-context';
import { Provider as TanStackQueryProvider } from '@/lib/tanstack-query/root-provider';

const TanStackQueryProviderContext = getContext();

const router = createRouter({
  routeTree,
  context: {
    ...TanStackQueryProviderContext,
  },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <TanStackQueryProvider {...TanStackQueryProviderContext}>
        <MantineProvider theme={theme}>
          <RouterProvider router={router} />
        </MantineProvider>
      </TanStackQueryProvider>
    </React.StrictMode>,
  );
}
