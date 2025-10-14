import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites, isUsingDatabase } = useMovieContext();

  if (favorites && favorites.length > 0) {
    return (
      <div className="favorites">
        <div className="favorites-header">
          <h2>Your Favorites</h2>
          <div className="storage-status">
            {isUsingDatabase ? (
              <span className="status-database">💾 Database Storage</span>
            ) : (
              <span className="status-local">💻 Local Storage</span>
            )}
          </div>
        </div>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Start adding movies to your favorites and they will appear here!</p>
      <div className="storage-info">
        {isUsingDatabase ? (
          <p className="info-text">💾 Favorites are saved to the database</p>
        ) : (
          <p className="info-text">💻 Favorites are saved locally (install Node.js for database sync)</p>
        )}
      </div>
    </div>
  );
}

export default Favorites;
