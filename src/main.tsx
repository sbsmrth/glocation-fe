import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import { Projects } from './features/projects/components/projects.tsx';
import { NotFoundPage } from './shared/components/not-found.tsx';
import { Graphs } from './features/graphs/components/graphs.tsx';

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: '/',
        element: <Navigate to="/proyectos" replace />,
      },
      {
        path: '/proyectos',
        index: true,
        element: <Projects />,
      },
      {
        path: '/graficos',
        element: <Graphs />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);
