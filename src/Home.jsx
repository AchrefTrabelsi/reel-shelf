// Home.jsx
// The "/" route. Everything that used to live directly in App now lives
// here: the filter bar, the add-movie form, and the filtered grid.
// Filter state (titleQuery/minRating) is local to Home since no other
// route needs it — only the shared `movies` list and `onAddMovie` come
// down as props from App.

import { useState, useMemo } from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovieForm from "./AddMovieForm";
import "./App.css";

function Home({ movies, onAddMovie }) {
  const [titleQuery, setTitleQuery] = useState("");
  const [minRating, setMinRating] = useState(0);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesTitle = movie.title
        .toLowerCase()
        .includes(titleQuery.toLowerCase());
      const matchesRating = movie.rating >= minRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleQuery, minRating]);

  return (
    <>
      <header className="app__header">
        <p className="app__eyebrow">Now Screening</p>
        <h1 className="app__title">The Reel Shelf</h1>
        <p className="app__subtitle">
          {movies.length} title{movies.length !== 1 ? "s" : ""} in your
          collection — {filteredMovies.length} showing
        </p>
      </header>

      <section className="app__controls">
        <Filter
          titleQuery={titleQuery}
          minRating={minRating}
          onTitleChange={setTitleQuery}
          onRatingChange={setMinRating}
        />
        <AddMovieForm onAddMovie={onAddMovie} />
      </section>

      <main>
        <MovieList movies={filteredMovies} />
      </main>
    </>
  );
}

export default Home;
