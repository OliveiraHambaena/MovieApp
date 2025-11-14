import { useEffect, useState } from "react";

function TVShowDetail({ showId }) {
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY || "4e8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c";

  useEffect(() => {
    async function fetchTrailer() {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.themoviedb.org/3/tv/${showId}/videos?api_key=${API_KEY}`
        );
        
        if (!res.ok) {
          console.warn('Failed to fetch trailer');
          setTrailerKey(null);
          return;
        }
        
        const data = await res.json();
        const trailer = data.results.find(
          (vid) => vid.type === "Trailer" && vid.site === "YouTube"
        );
        if (trailer) setTrailerKey(trailer.key);
        else setTrailerKey(null);
      } catch (error) {
        console.error('Error fetching trailer:', error);
        setTrailerKey(null);
      } finally {
        setLoading(false);
      }
    }
    fetchTrailer();
  }, [showId]);

  if (loading) {
    return <p style={{ color: 'white', textAlign: 'center', padding: '2rem' }}>Loading trailer...</p>;
  }

  return (
    <div>
      {trailerKey ? (
        <iframe
          width="800"
          height="450"
          src={`https://www.youtube.com/embed/${trailerKey}`}
          title="TV Show Trailer"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={{ maxWidth: '100%' }}
        ></iframe>
      ) : (
        <p style={{ color: 'white', textAlign: 'center', padding: '2rem' }}>No trailer available for this show.</p>
      )}
    </div>
  );
}

export default TVShowDetail;
