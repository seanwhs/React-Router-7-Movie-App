# 🎬 Movie App — Design & Architecture Document

**Purpose**
This document captures the **architectural decisions, design principles, and system-level structure** of the Movie App. It is written primarily for **self-learning and future reference**, and secondarily as onboarding material for anyone reviewing the codebase.

It complements:

* **README.md** — *What the app does*
* **CODE_WALKTHROUGH.md** — *How the code works*
* **DESIGN_ARCHITECTURE.md (this file)** — *Why the app is designed this way*

---

## 1️⃣ Project Overview

The Movie App is a **client-side React application** that consumes data from the **TMDB API** to provide a simple movie-browsing experience.

### Core Features

* View **popular movies**
* Search movies by title
* View **detailed movie information**
* Mark and manage **favorite movies**

### Technology Stack

* **Frontend:** React 18+, React Router v7 (Data Router)
* **State Management:** React Context API
* **Styling:** Vanilla CSS (component/page-scoped)
* **Data Source:** The Movie Database (TMDB) API

---

## 2️⃣ Folder & File Structure

```
RR7 Movie App/
├─ src/
│  ├─ components/
│  │  ├─ MovieCard.jsx       # Reusable movie UI + interactions
│  │  └─ Navbar.jsx          # Top-level navigation
│  ├─ context/
│  │  └─ MovieContext.jsx    # Global favorites state
│  ├─ pages/
│  │  ├─ Home.jsx            # Popular movies + search (loader-based)
│  │  ├─ Favorites.jsx       # Favorites view
│  │  └─ MovieDetail.jsx     # Movie details (loader-based)
│  ├─ services/
│  │  └─ api.js              # TMDB API abstraction
│  ├─ css/                   # Component & page styles
│  ├─ App.jsx                # Layout route (<Navbar /> + <Outlet />)
│  └─ main.jsx               # Router configuration + app bootstrap
├─ README.md
├─ CODE_WALKTHROUGH.md
└─ DESIGN_ARCHITECTURE.md
```

**Intent:** Each folder has a *single responsibility* to keep mental overhead low.

---

## 3️⃣ Core Design Principles

### 1. Separation of Concerns

| Layer      | Responsibility                     |
| ---------- | ---------------------------------- |
| Pages      | Routing, loaders, page composition |
| Components | Reusable UI & interactions         |
| Context    | Global client-side state           |
| Services   | External API access                |

Pages never fetch data directly; components never know about routing; services never touch UI.

---

### 2. URL as the Source of Truth

* Every major view maps to a URL
* Page data is loaded **because of navigation**, not component lifecycle
* Users can bookmark and refresh any page safely

This aligns directly with **React Router v7’s data-first philosophy**.

---

### 3. Minimal Global State

Only one piece of global state exists:

* `favorites[]`

All other state is:

* **Route state** (handled by loaders)
* **Local UI state** (search input, transient errors)

---

## 4️⃣ Routing Architecture (React Router v7)

### Route Configuration (`main.jsx`)

```jsx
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

### Key Architectural Decisions

| Decision                  | Rationale                     |
| ------------------------- | ----------------------------- |
| Layout route (`App.jsx`)  | Shared UI without duplication |
| Nested routes             | Clear URL → UI mapping        |
| Loaders                   | Data fetched *before* render  |
| Absolute navigation paths | Avoids nested routing bugs    |

---

## 5️⃣ Data Fetching Architecture (Loaders)

### Loader-Based Flow

```
User navigates
   ↓
Router matches route
   ↓
loader() executes
   ↓
services/api.js
   ↓
TMDB API
   ↓
Data returned
   ↓
Component renders via useLoaderData()
```

### Why Loaders Matter

* Eliminates `useEffect`-driven fetch logic
* Prevents loading flicker
* Centralizes data requirements at the routing layer

**Principle:**

> Pages receive data — they don’t orchestrate fetching.

---

## 6️⃣ Global State Architecture (Context API)

### Why Context Is Used

Favorites need to be accessed by:

* `Home` (add/remove)
* `Favorites` (display)
* `MovieCard` (toggle state)

### Context Shape

```
MovieContext
├─ favorites[]
├─ addToFavorites(movie)
├─ removeFromFavorites(id)
└─ isFavorite(id)
```

### Provider Placement

```jsx
<MovieProvider>
  <Navbar />
  <Outlet />
</MovieProvider>
```

**Reason:** All routed pages require access → provider wraps the layout route.

---

## 7️⃣ UI Composition Strategy

### Reusable Components

`MovieCard` is intentionally:

* Stateless (no ownership of global data)
* Reusable across multiple pages
* Driven by props + context only

This allows the same UI to be used in **Home** and **Favorites** without duplication.

---

## 8️⃣ Navigation & UX Flow

### Movie Card Click Flow

```
User clicks movie card
     ↓
navigate('/movie/:id')
     ↓
Route loader executes
     ↓
Movie details fetched
     ↓
MovieDetail renders
```

### Why This Is Better Than `useEffect`

* No race conditions
* No duplicated fetch logic
* Navigation and data are tightly aligned

---

## 9️⃣ Styling Architecture

### Strategy

* One CSS file per component/page
* Grid-based layouts for responsiveness
* Media queries for mobile
* Visual effects isolated to components

### Guiding Rule

> Styling supports comprehension — it never hides logic.

---

## 🔟 React Router v7 vs v6 (Mental Model Shift)

### v6 Pattern

```
Component mounts
→ useEffect()
→ fetch
→ setState
→ render
```

### v7 Pattern

```
Navigation
→ loader()
→ data ready
→ render
```

### Outcome

| v6                    | v7                         |
| --------------------- | -------------------------- |
| Component-driven data | Route-driven data          |
| Manual loading states | Built-in navigation states |
| Harder to reason      | URL-centric clarity        |

---

## 1️⃣1️⃣ Security Considerations

* API key stored in `.env`
* Accessed via `import.meta.env.VITE_TMDB_API_KEY`
* Never committed to source control

⚠️ **Reminder:** Frontend API keys are *restricted*, not *secret*.

---

## 1️⃣2️⃣ Mental Model Summary

> **React Router v7 turns routing into the backbone of the application.**

* Routes define **what data is needed**
* Loaders define **how data is fetched**
* Components define **how data is displayed**
* Context defines **what state is shared**

---

## ✅ Final Reflection

This application is intentionally:

* Simple
* Explicit
* Slightly over-structured

The priority is **clarity and learning**, not premature optimization.
