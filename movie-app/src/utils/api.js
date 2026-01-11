const API_KEY = "YOUR_REAL_API_KEY";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}?s=${query}&apikey=${API_KEY}`
  );
  return response.json();
};

export const getMovieDetails = async (id) => {
  const response = await fetch(
    `${BASE_URL}?i=${id}&plot=full&apikey=${API_KEY}`
  );
  return response.json();
};