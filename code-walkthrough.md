# Movie App - React Router v7 Code Walkthrough (Full Rewrite)

This walkthrough explains the full **Movie App** built with **React Router v7**, highlighting project structure, routing, loaders, context, and styling. It's intended for **personal learning and review**.

---

## 1. Project Structure

```
RR7 Movie App/src/
├─ components/
│  ├─ MovieCard.jsx        # Displays a single movie card with poster, title, and favorite button
│  └─ Navbar.jsx           # Navigation bar with Home/Favorites links
├─ context/
│  └─ MovieContext.jsx    # Context API for managing favorites globally
├─ pages/
│  ├─ Home.jsx            # Homepage: popular movies & search functionality
│  ├─ Favorites.jsx       # Page showing favorite movies
│  └─ MovieDetail.jsx     # Movie detail page
├─ services/
│  └─ api.js              # Fetch TMDB API data (popular/search/details)
├─ css/                   # Stylesheets for components/pages
├─ App.jsx                # Layout wrapper using <Outlet />
├─ main.jsx               # Entry point: setup router & render app
└─ .env                   # Store API key securely (VITE_TMDB_API_KEY)
```

---

## 2. Routing & Loaders (main.jsx)

* **React Router v7** is used with `createBrowserRouter`.
* Nested routes allow `App.jsx` to act as a **layout wrapper** with `<Outlet />`.
* `loader` functions fetch data before page renders.

```js
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <div>Page Not Found</div>,
    children: [
      { index: true, element: <Home />, loader: homeLoader },
      { path: 'favorites', element: <Favorites /> },
      { path: 'movie/:id', element: <MovieDetail />, loader: movieDetailLoader },
    ],
  },
]);
```

* `useNavigation()` tracks loading state.
* `useLoaderData()` provides preloaded data.

---

## 3. App Layout (App.jsx)

* Wraps children with `MovieProvider` for global favorites state.
* Renders `<Navbar />` and `<Outlet />` for child pages.

```jsx
<MovieProvider>
  <Navbar />
  <main className="main-content">
    <Outlet />
  </main>
</MovieProvider>
```

---

## 4. Context API (MovieContext.jsx)

* Manages favorites using `useState`.
* Provides functions: `addToFavorites`, `removeFromFavorites`, `isFavorite`.
* Used across multiple components without prop drilling.

```js
const { favorites, addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();
```

---

## 5. Components

### MovieCard.jsx

* Displays poster, title, release year, and favorite button.
* Card click navigates to `/movie/:id` using `useNavigate()`.
* Favorite button stops propagation to avoid navigation.
* Styles include hover effects and heart button color change.

### Navbar.jsx

* Uses `<NavLink>` for active link highlighting.
* Links to Home (`/`) and Favorites (`/favorites`).

---

## 6. Pages

### Home.jsx

* `homeLoader` fetches popular movies.
* Displays loading state using `useNavigation()`.
* Supports search via `searchMovies`.
* Uses `useLoaderData()` for initial movie list.

### Favorites.jsx

* Displays movies from context favorites.
* Handles empty state gracefully.
* Uses `MovieCard` for consistency.

### MovieDetail.jsx

* `movieDetailLoader` fetches movie data by ID.
* Displays poster (smaller for readability), title, release date, overview, and rating.
* Uses `max-width` and `object-fit: contain` for better poster layout.

---

## 7. Services (api.js)

* Fetches data from TMDB API.
* API key stored in `.env` (`VITE_TMDB_API_KEY`) for security.
* Functions: `getPopularMovies`, `searchMovies`, `getMovieDetails`.

```js
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
```

* Separates API logic from components.

---

## 8. Styling (CSS)

* Uses modular CSS per component/page.
* `MovieDetail.css` has smaller poster for readability.
* Responsive design handled with media queries.
* Grid layout used for movies.
* Hover and active states improve UX.

---

## 9. Key React Router v7 Features Learned

1. Nested routes with `<Outlet />`
2. Data loaders (`loader`) for pre-render fetch
3. `errorElement` for handling 404 pages
4. Programmatic navigation (`useNavigate`)
5. Active link styling with `<NavLink>`
6. Navigation state (`useNavigation`) for loading indicators

---

## 10. Best Practices & Lessons

* Keep API calls separate from UI.
* Use context for global state management.
* Store sensitive keys in `.env`.
* Use loaders for faster page rendering.
* Handle empty/error states gracefully.
* Use modular CSS for maintainable styling.

---

This walkthrough is **designed to help self-learn RR7 concepts and React structure**, serving as a reference for future projects.
