const API_KEY = import.meta.env.VITE_TMDB_API_KEY || "4e8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    
    if (!response.ok) {
      if (response.status === 403 || response.status === 401) {
        console.warn('TMDB API key is invalid. Please add a valid key.');
        // Return empty array instead of throwing to prevent app crash
        return [];
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    // Return empty array on error to prevent app crash
    return [];
  }
};

export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        query
      )}`
    );
    
    if (!response.ok) {
      if (response.status === 403 || response.status === 401) {
        console.warn('TMDB API key is invalid. Please add a valid key.');
        return [];
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};