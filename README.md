# Movie App - React Router v7 (RR7) Learning Repo

This is a personal learning repository for practicing **React Router v7 (RR7)** with a movie app. The goal is to document what I learned while building a movie listing app using the TMDB API.

---

## Features

* Browse popular movies (fetched from TMDB API)
* Search for movies by title
* Mark movies as favorites and view them in a separate page
* Click on a movie to view detailed info (title, overview, release date, rating)
* Fully navigable using RR7 nested routes
* Active navigation highlighting using `<NavLink>`
* Responsive design

---

## React Router v7 (RR7) Concepts Learned

1. **Nested Routes with Layouts**

   * `App.jsx` acts as a layout wrapper with `<Outlet />`.
   * Child routes (`Home`, `Favorites`, `MovieDetail`) render inside the layout.

2. **Loaders for Data Fetching**

   * `homeLoader` fetches popular movies before the Home page renders.
   * `movieDetailLoader` fetches details for a single movie before rendering the detail page.

3. **Error Handling**

   * `errorElement` displays a simple "Page Not Found" for invalid routes.

4. **Navigation**

   * `<NavLink>` to highlight active links in Navbar.
   * `useNavigate()` to programmatically navigate when clicking a movie card.

5. **React Router Transitions (useNavigation)**

   * Used `useNavigation()` to detect loading state for search results and display a loading spinner.

6. **Absolute Paths in `navigate()`**

   * Ensures correct routing for nested routes.

7. **Environment Variables for API Key**

   * Secured the TMDB API key using `VITE_TMDB_API_KEY`.
   * `.env` is ignored in git to prevent exposing keys.

---

## Project Structure

```
frontend/src/
├─ components/
│  ├─ MovieCard.jsx
│  └─ Navbar.jsx
├─ context/
│  └─ MovieContext.jsx
├─ pages/
│  ├─ Home.jsx
│  ├─ Favorites.jsx
│  └─ MovieDetail.jsx
├─ services/
│  └─ api.js
├─ css/
│  ├─ App.css
│  ├─ Home.css
│  ├─ Favorites.css
│  ├─ MovieCard.css
│  └─ MovieDetail.css
├─ App.jsx
└─ main.jsx
```

---

## Learned Best Practices

* Use **loaders** to fetch data before rendering components.
* Keep **nested routes and layout separation** clean for scalability.
* Protect API keys using **environment variables**.
* Use `object-fit: contain` for posters to make the detail page more readable.
* Handle empty states gracefully (no favorites, failed search, invalid movie ID).

---

## To Run Locally

1. Clone the repo
2. Create a `.env` file:

```
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

3. Install dependencies:

```
npm install
```

4. Run the dev server:

```
npm run dev
```

5. Open browser at `http://localhost:5173`

---

## Notes / Next Steps

* Experiment with **RR7 modals** for MovieDetail instead of a separate page.
* Add **pagination** for popular movies.
* Use **React Suspense** for smoother loading transitions.
* Practice **route protection** and redirects.

---

This repo is primarily a **learning playground** for React Router v7 concepts and data loading patterns.
