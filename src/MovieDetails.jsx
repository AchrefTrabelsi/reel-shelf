// MovieDetails.jsx
// The "/movie/:id" route. Reads the id from the URL with useParams,
// looks the movie up in the `movies` array passed down from App, and
// shows its poster, full description, and embedded trailer.
// The Back button uses useNavigate(-1) to return to wherever the user
// came from (normally "/"), which also preserves any filters they'd set.

import { useParams, useNavigate, Link } from "react-router-dom";
import "./App.css";

function MovieDetails({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => String(m.id) === id);

  if (!movie) {
    return (
      <div className="details">
        <p>We couldn't find that movie.</p>
        <Link to="/" className="btn btn--ghost">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const { title, description, posterURL, rating, trailerURL } = movie;

  return (
    <div className="details">
      <button className="btn btn--ghost details__back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details__layout">
        <img className="details__poster" src={posterURL} alt={`Poster for ${title}`} />

        <div className="details__info">
          <p className="app__eyebrow">Movie Details</p>
          <h1 className="details__title">{title}</h1>
          <p className="details__rating">Rating: {rating.toFixed(1)} / 5</p>
          <p className="details__description">{description}</p>

          {trailerURL ? (
            <div className="details__trailer">
              <iframe
                src={trailerURL}
                title={`${title} trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <p className="details__no-trailer">No trailer available for this title.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
