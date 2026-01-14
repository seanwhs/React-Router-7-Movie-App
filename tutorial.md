# 🎬 Building a Modern React Movie App

**Stack:** React · Vite · React Router 7 (Data APIs) · Context API · TMDB API

---

## What You Are Building

By following these steps, you will build a **modern, production-style React Movie Application** that:

* Loads **popular movies** on first visit
* Allows users to **search movies**
* Displays **movie detail pages** using dynamic routes
* Lets users **favorite movies**
* Shares favorites across pages using **Context API**
* Uses **React Router 7 loaders** instead of `useEffect`

---

## Architectural Rules (Read This First)

Before writing code, internalize these rules:

1. **All server data is fetched in route loaders**
2. **All user state lives in Context**
3. **Components render data — they do not fetch it**
4. **Routing controls both navigation and data flow**
5. **API calls are centralized in a service layer**

These rules will guide every step.

---

# STEP 1 — Create the Project

We use **Vite** for speed and modern defaults.

### 1.1 Initialize the App

```bash
npm create vite@latest movie-app -- --template react
cd movie-app
npm install
```

### 1.2 Install React Router

```bash
npm install react-router-dom
```

React Router 7 will manage:

* Page navigation
* Data loading
* Route matching

---

# STEP 2 — Configure Environment Variables

### 2.1 Create `.env`

At the project root, create:

```env
VITE_TMDB_API_KEY=your_actual_tmdb_api_key_here
```

### Why This Matters

* Keeps secrets out of source code
* Works with Vite’s build system
* Makes your app deployable

---

# STEP 3 — Create the API Service Layer

### 3.1 Create File Structure

```plaintext
src/
 └─ services/
    └─ api.js
```

### 3.2 Implement API Functions

The API layer does **one job only**: talk to TMDB.

It exposes:

* `getPopularMovies()`
* `searchMovies(query)`
* `getMovieDetails(id)`

### Design Rule

> **Components and loaders never construct URLs or manage API keys.**
> They call service functions.

---

# STEP 4 — Create Global State with Context API

Favorites must be accessible across multiple pages.

### 4.1 Create Context Folder

```plaintext
src/
 └─ context/
    └─ MovieContext.jsx
```

### 4.2 Define the Context

The context manages:

* `favorites` (array of movies)
* `addToFavorites(movie)`
* `removeFromFavorites(id)`
* `isFavorite(id)`

### 4.3 Create the Provider

Wrap the app with `MovieProvider` so:

* Home page
* Favorites page
* Movie cards

can all access the same data.

---

# STEP 5 — Define Routing with Loaders (React Router 7)

### 5.1 Open `main.jsx`

This file defines **the entire navigation and data strategy**.

---

### 5.2 Define the Routes

| Path         | Purpose           |
| ------------ | ----------------- |
| `/`          | Home page         |
| `/favorites` | Favorites page    |
| `/movie/:id` | Movie detail page |

---

### 5.3 Add Loaders

Create loaders for:

* **Home** → fetch popular movies
* **Movie Detail** → fetch a single movie by ID

### Loader Rule

> Loaders run **before** rendering.
> Components receive ready-to-use data.

---

### 5.4 Create the Router

Use `createBrowserRouter` and define:

* A **layout route** (`App`)
* Nested child routes
* Loaders attached to routes

---

### 5.5 Render the Router

Wrap everything in:

```jsx
<RouterProvider router={router} />
```

---

# STEP 6 — Build the Layout Shell (`App.jsx`)

### 6.1 Purpose of `App.jsx`

This is **not a page**.
It is the **persistent application shell**.

It contains:

* Global state provider
* Navigation bar
* Outlet for route content

---

### 6.2 Required Structure

```jsx
<MovieProvider>
  <Navbar />
  <main>
    <Outlet />
  </main>
</MovieProvider>
```

### Why This Works

* Navbar never unmounts
* Favorites state persists
* Only page content changes

---

# STEP 7 — Create the Navigation Bar

### 7.1 Create `Navbar.jsx`

The navbar provides links to:

* Home (`/`)
* Favorites (`/favorites`)

### 7.2 Use `NavLink`

`NavLink` automatically applies an `active` class to the current route.

This improves UX and clarity.

---

# STEP 8 — Create the MovieCard Component

### 8.1 Purpose

`MovieCard` is a **reusable UI component**.

It:

* Displays a movie poster and title
* Navigates to the detail page
* Toggles favorite status

---

### 8.2 Navigation Logic

* Use `useNavigate`
* Clicking the card navigates to `/movie/:id`

---

### 8.3 Favorite Button Logic

* Uses Context API
* Calls `addToFavorites` or `removeFromFavorites`

### Critical UX Detail

Use:

```js
e.stopPropagation()
```

This prevents the favorite button click from triggering navigation.

---

# STEP 9 — Build the Home Page

### 9.1 Create `Home.jsx`

This page demonstrates **loader-first rendering**.

---

### 9.2 Consume Loader Data

```js
const { movies } = useLoaderData();
```

There is **no `useEffect`**.

---

### 9.3 Implement Search

* Controlled input field
* Calls `searchMovies`
* Replaces displayed movies

---

### 9.4 Handle Navigation State

Use `useNavigation()` to:

* Detect loading states
* Display a loading indicator during transitions

---

# STEP 10 — Build the Favorites Page

### 10.1 Create `Favorites.jsx`

This page uses **Context only**.

No loader is needed.

---

### 10.2 Conditional Rendering

* If favorites exist → show movie grid
* If empty → show friendly empty state

---

# STEP 11 — Build the Movie Detail Page

### 11.1 Create `MovieDetail.jsx`

This page uses a **dynamic route**: `/movie/:id`.

---

### 11.2 Create the Loader

The loader:

1. Reads `params.id`
2. Calls `getMovieDetails(id)`
3. Returns the movie object

---

### 11.3 Render Movie Details

The component accesses data using:

```js
useLoaderData()
```

No fetching logic exists in the component.

---

# STEP 12 — Add Styling

### 12.1 Create CSS Structure

```plaintext
src/css/
 ├─ index.css
 ├─ App.css
 ├─ Navbar.css
 ├─ MovieCard.css
 ├─ Home.css
 ├─ Favorites.css
 └─ MovieDetail.css
```

---

### 12.2 Layout Strategy

* Use CSS Grid for movie lists
* Ensure responsive layouts
* Use hover and transition effects for interactivity

---

# STEP 13 — Understand the Data Flow (Final Mental Model)

1. User navigates to a route
2. React Router runs the loader
3. Loader calls API service
4. Data is returned
5. Component renders once with data
6. User interacts (favorites)
7. Context updates globally

---

# ✅ You Have Built a Modern React App

You now have:

* A loader-driven React Router 7 app
* Clean separation of concerns
* Shared global state
* Predictable data flow
* Scalable architecture

---

# 🚀 Optional Next Steps

* Persist favorites with `localStorage`
* Add route-level error boundaries
* Add skeleton loaders
* Cache loader results
* Introduce authentication



