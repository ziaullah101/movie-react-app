import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";

export default function NewMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNewMovies = async () => {
    setLoading(true);
    const res = await fetch(`https://www.omdbapi.com/?apikey=e5291706&s=2024`);
    const data = await res.json();
    setMovies(data.Search || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchNewMovies();
  }, []);

  return (
    <div className="home">
      <h1>🔥 New Movies</h1>
      {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
    </div>
  );
}
