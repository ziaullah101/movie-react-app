import { useState, useEffect, useRef } from "react";
import MovieList from "../components/MovieList";

function Home() {
  const [movies, SetMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();

  const fetchMovies = async (query, page = 1) => {
    setLoading(true);
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=e5291706&s=${query}&page=${page}`
    );
    const data = await res.json();
    SetMovies(data.Search || []);
    setLoading(false);
  };

  const [page, setPage] = useState(1);

  const changePage = (p) => {
    setPage(p);
    fetchMovies(inputRef.current.value || "Avengers", p);
  };

  useEffect(() => {
    fetchMovies("Avengers");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = inputRef.current.value.trim();
    if (query) fetchMovies(query);
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch}>
        <input
          ref={inputRef}
          className="searchInput"
          placeholder="Search for a movie..."
        />
        <button type="submit">Search 🔎</button>
      </form>

      {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
    </div>
  );
}

export default Home;
