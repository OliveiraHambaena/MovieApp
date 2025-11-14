import { useState, useEffect } from "react";
import TVShowCard from "../components/TVShowCard";
import { getPopularTVShows, searchTVShows } from "../services/api";
import "../css/Home.css";

function TVShows() {
  const [shows, setShows] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPopularShows();
  }, []);

  const loadPopularShows = async () => {
    try {
      setLoading(true);
      setError(null);
      const popularShows = await getPopularTVShows();
      setShows(popularShows);
    } catch (error) {
      console.error("Failed to load TV shows:", error);
      setError("Failed to load TV shows. Please check your TMDB API key.");
      setShows([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadPopularShows();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const results = await searchTVShows(searchQuery);
      setShows(results);
    } catch (error) {
      console.error("Failed to search TV shows:", error);
      setError("Failed to search TV shows. Please check your TMDB API key.");
      setShows([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for TV shows..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && (
        <div className="error-message" style={{ color: '#e50914', textAlign: 'center', padding: '2rem' }}>
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="loading" style={{ color: 'white', textAlign: 'center', padding: '2rem' }}>Loading...</div>
      ) : (
        <div className="movies-grid">
          {shows.length === 0 ? (
            <p style={{ color: 'white', textAlign: 'center', padding: '2rem', gridColumn: '1 / -1' }}>
              No TV shows found.
            </p>
          ) : (
            shows.map((show) => (
              <TVShowCard key={show.id} show={show} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default TVShows;
