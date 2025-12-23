import React, { useState } from "react";
import "./App.css";
import movies from "./Movie";
import MovieCard from "./Moviecard";



function App() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const genres = ["All", "Action", "Sci-Fi", "Drama", "Thriller"];

  const filteredMovies = movies.filter((movie) => {
    const matchSearch =
      movie.title.toLowerCase().includes(search.toLowerCase()) ||
      movie.description.toLowerCase().includes(search.toLowerCase());

    const matchGenre =
      genre === "All" || movie.genre.toLowerCase().includes(genre.toLowerCase());

    return matchSearch && matchGenre;
  });

  return (
    <div className="app">
      <h1>🎬 Movie Recommendation App</h1>

      <input
        className="search"
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="genres">
        {genres.map((g) => (
          <button
            key={g}
            className={genre === g ? "active" : ""}
            onClick={() => setGenre(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;
