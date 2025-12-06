import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";

export default function TrendingMovies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchTrending = async () => {
    setLoading(true);
    setError(false);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=e5291706&s=Avengers&page=${page}`
      );

      const data = await res.json();

      if (data.Response === "False") {
        setError(true);
        setMovies([]);
      } else {
        setMovies(data.Search);
      }
    } catch (err) {
      setError(true);
      setMovies([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchTrending();
  }, [page]);

  return (
    <div className="home">
      <h2>🔥 Trending Movies</h2>

      {loading && <p>Loading...</p>}
      {error && <p>No movies found!</p>}
      {!loading && !error && <MovieList movies={movies} />}

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          ◀ Prev
        </button>
        <span>Page {page}</span>
        <button onClick={() => setPage(page + 1)}>Next ▶</button>
      </div>
    </div>
  );
}
