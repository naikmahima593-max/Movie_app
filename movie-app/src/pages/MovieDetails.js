import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../utils/api";
import { getFavorites, saveFavorites } from "../utils/storage";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  const [favorites, setFavorites] = useState(getFavorites());

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  const isFavorite = favorites.some((fav) => fav.imdbID === movie.imdbID);

  const toggleFavorite = () => {
    let updatedFavorites;
    if (isFavorite) {
      updatedFavorites = favorites.filter(
        (fav) => fav.imdbID !== movie.imdbID
      );
    } else {
      updatedFavorites = [...favorites, movie];
    }
    setFavorites(updatedFavorites);
    saveFavorites(updatedFavorites);
  };

  return (
    <div className="details">
      <img src={movie.Poster} alt={movie.Title} />
      <div>
        <h2>{movie.Title}</h2>
        <p>{movie.Plot}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p><strong>Runtime:</strong> {movie.Runtime}</p>
        <button onClick={toggleFavorite}>
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;
