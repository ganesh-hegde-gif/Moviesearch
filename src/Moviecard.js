import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
    <h3>{movie.title}</h3>
<div className="rating">⭐ {movie.rating}</div>
<p>{movie.description}</p>
<img src={movie.poster} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <span className="badge">{movie.genre}</span>
    </div>
  );
}

export default MovieCard;
