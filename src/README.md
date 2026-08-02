# The Reel Shelf — React Hooks + Router Checkpoint

A movie catalog with client-side routing: a home grid and a per-movie
description/trailer page.

## Structure

```
mockMovies.js       seed data (title, description, posterURL, rating, trailerURL)
MovieCard.jsx        one movie card — now a <Link> to /movie/:id
MovieList.jsx        maps the (filtered) movies to MovieCard
Filter.jsx           controlled title + minimum-rating filter inputs
AddMovieForm.jsx      controlled form to add a new movie (incl. trailer URL)
Home.jsx              "/" route: filter bar + add-movie form + grid
MovieDetails.jsx       "/movie/:id" route: description, embedded trailer, Back
App.jsx               owns the shared `movies` state, defines <Routes>
App.css               styling
main.jsx              entry point, wraps <App /> in <BrowserRouter>
```

## Routing

- `/` renders `Home`, which shows the filterable grid.
- Clicking a `MovieCard` navigates to `/movie/:id` (the card is a
  `react-router-dom` `<Link>`).
- `MovieDetails` reads `id` from the URL with `useParams`, looks the
  movie up in the shared `movies` array, and shows its full
  description plus an embedded trailer (`<iframe>` pointed at a
  YouTube **embed** URL, e.g. `https://www.youtube.com/embed/VIDEO_ID`).
- The **Back** button calls `useNavigate(-1)`, so it returns to
  whatever page you came from (normally `/`).

## Hooks used

- `useState` — the shared movie list (`App`), the filter values
  (`Home`), and the add-movie form's own draft fields.
- `useMemo` (`Home`) — recomputes the filtered list only when
  `movies`, `titleQuery`, or `minRating` change.
- `useParams` (`MovieDetails`) — reads `:id` from the current URL.
- `useNavigate` (`MovieDetails`) — programmatic "go back" navigation.

## Run it

**With Vite:**
```bash
npm create vite@latest reel-shelf -- --template react
cd reel-shelf
npm install
npm install react-router-dom
# copy these files into reel-shelf/src, overwriting App.jsx/App.css/main.jsx
npm run dev
```

**With Create React App:**
```bash
npx create-react-app reel-shelf
cd reel-shelf
npm install react-router-dom
# copy these files into reel-shelf/src, rename main.jsx to index.js
npm start
```
