import { useState, useEffect } from "react";
import MovieList from "../components/MovieList";

export default function Categories() {
  const [category, setCategory] = useState("action");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const categoryKeywords = {
    action: "Avengers",
    horror: "Conjuring",
    scifi: "Star Wars",
  };

  const fetchCategoryMovies = async () => {
    setLoading(true);

    const keyword = categoryKeywords[category];

    const res = await fetch(
      `https://www.omdbapi.com/?apikey=e5291706&s=${keyword}`
    );

    const data = await res.json();

    setMovies(data.Search || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategoryMovies();
  }, [category]);

  return (
    <div className="home">
      <h2>🎭 Movie Categories</h2>

      <div className="category-buttons">
        <button onClick={() => setCategory("action")}>Action</button>
        <button onClick={() => setCategory("horror")}>Horror</button>
        <button onClick={() => setCategory("scifi")}>Sci-Fi</button>
      </div>

      {loading ? <p>Loading…</p> : <MovieList movies={movies} />}
    </div>
  );
}
