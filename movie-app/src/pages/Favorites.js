import { useState } from "react";
import { getFavorites, saveFavorites } from "../utils/storage";

function Favorites() {
  const [favorites, setFavorites] = useState(getFavorites());

  const removeFavorite = (id) => {
    const updated = favorites.filter((movie) => movie.imdbID !== id);
    setFavorites(updated);
    saveFavorites(updated);
  };

  return (
    <div className="container">
      <h2>My Favorites</h2>
      <div className="movie-grid">
        {favorites.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img src={movie.Poster} alt={movie.Title} />
            <h3>{movie.Title}</h3>
            <button onClick={() => removeFavorite(movie.imdbID)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
