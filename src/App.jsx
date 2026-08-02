// App.jsx
// Root component. Owns the one piece of state that's shared across
// routes: the `movies` list (useState). Filter state now lives inside
// Home, since only the "/" route needs it.
// Routes:
//   "/"          -> Home         (filter bar, add-movie form, grid)
//   "/movie/:id" -> MovieDetails (description + trailer + Back button)

import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import MovieDetails from "./MovieDetails";
import mockMovies from "./mockMovies";
import "./App.css";

let nextId = mockMovies.length + 1;

function App() {
  const [movies, setMovies] = useState(mockMovies);

  const handleAddMovie = (newMovie) => {
    setMovies((prev) => [...prev, { ...newMovie, id: nextId++ }]);
  };

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home movies={movies} onAddMovie={handleAddMovie} />} />
        <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;
