import { useState } from "react"
import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieDetail from "./MovieDetail"

function MovieCard({movie}) {
    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const [showTrailer, setShowTrailer] = useState(false)
    const favorite = isFavorite(movie.id)

    function onFavoriteClick(e) {
        e.stopPropagation()
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }

    function handleCardClick() {
        setShowTrailer(true)
    }

    function closeTrailer() {
        setShowTrailer(false)
    }

    return <>
        <div className="movie-card" onClick={handleCardClick}>
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}/>
                <div className="movie-overlay">
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                        ♥
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>

        {showTrailer && (
            <div className="trailer-modal" onClick={closeTrailer}>
                <div className="trailer-content" onClick={(e) => e.stopPropagation()}>
                    <button className="close-btn" onClick={closeTrailer}>×</button>
                    <h2>{movie.title}</h2>
                    <MovieDetail movieId={movie.id} />
                </div>
            </div>
        )}
    </>
}

export default MovieCard