import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function MoviesDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      const res = await fetch(`http://www.omdbapi.com/?apikey=e5291706&i=${id}`);
      const data = await res.json();
      setMovie(data);
    }
    getMovie();
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="movie-detail">
      <h2>{movie.Title}</h2>
      <img alt={movie.Title} src={movie.Poster} />
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Released:</strong> {movie.Released}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <Link to={`/play/${movie.imdbID}`} className="back-btn">▶ Play Movie</Link>
    </div>
  );
}

export default MoviesDetail;
