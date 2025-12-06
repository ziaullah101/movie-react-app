import { Link } from "react-router-dom";
import { useState } from "react";

function MovieCard({ movie }) {
  const [imageError, setImageError] = useState(false);
  
  if (!movie.imdbID) return null;

  const posterUrl = !imageError && movie.Poster !== "N/A" 
    ? movie.Poster 
    : "https://via.placeholder.com/300x450/1a1a1a/666?text=No+Poster";

  return (
    <div className="movie-card">
      <div className="movie-card-inner">
        <div className="poster-wrapper">
          <img 
            alt={movie.Title} 
            src={posterUrl}
            onError={() => setImageError(true)}
            className="movie-poster"
          />
          <div className="poster-overlay">
            <Link to={`/movie/${movie.imdbID}`} className="details-btn">
              <span>View Details</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
        
        <div className="movie-info">
          <h3 className="movie-title">{movie.Title}</h3>
          <div className="movie-meta">
            <span className="year-badge">{movie.Year}</span>
            {movie.Type && (
              <span className="type-badge">{movie.Type}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;