import { useState } from "react"
import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext"
import TVShowDetail from "./TVShowDetail"

function TVShowCard({show}) {
    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const [showTrailer, setShowTrailer] = useState(false)
    
    // Normalize show data to match movie format
    const normalizedShow = {
        id: show.id,
        title: show.name,
        poster_path: show.poster_path,
        release_date: show.first_air_date,
        overview: show.overview
    }
    
    const favorite = isFavorite(show.id)

    function onFavoriteClick(e) {
        e.stopPropagation()
        if (favorite) removeFromFavorites(show.id)
        else addToFavorites(normalizedShow)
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
                <img src={`https://image.tmdb.org/t/p/w500${show.poster_path}`} alt={show.name}/>
                <div className="movie-overlay">
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                        ♥
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{show.name}</h3>
                <p>{show.first_air_date?.split("-")[0]}</p>
            </div>
        </div>

        {showTrailer && (
            <div className="trailer-modal" onClick={closeTrailer}>
                <div className="trailer-content" onClick={(e) => e.stopPropagation()}>
                    <button className="close-btn" onClick={closeTrailer}>×</button>
                    <h2>{show.name}</h2>
                    <TVShowDetail showId={show.id} />
                </div>
            </div>
        )}
    </>
}

export default TVShowCard
