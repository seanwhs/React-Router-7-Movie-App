// main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.jsx';
import Home, { homeLoader } from './pages/Home.jsx';
import Favorites from './pages/Favorites.jsx';
import MovieDetail, { movieDetailLoader } from './pages/MovieDetail.jsx';

import './css/index.css';

// Define the router with nested routes and loaders
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <div style={{ padding: '2rem' }}>Page Not Found</div>,
    children: [
      { index: true, element: <Home />, loader: homeLoader },
      { path: 'favorites', element: <Favorites /> },
      { path: 'movie/:id', element: <MovieDetail />, loader: movieDetailLoader },
    ],
  },
]);

// Render the router
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);