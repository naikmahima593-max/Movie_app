import { useState } from "react";
import { searchMovies } from "../utils/api";
import { Link } from "react-router-dom";

function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const handleSearch = async () => {
    if (!query) return;

    const data = await searchMovies(query);
    console.log("API Response:", data); // DEBUG

    if (data && data.Search) {
  setMovies(data.Search);
} else {
  setMovies([]);
}
  };

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/200x300"
              }
              alt={movie.Title}
            />
            <h3>{movie.Title}</h3>
            <Link to={`/movie/${movie.imdbID}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
