import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ActorProfile() {
  const { name } = useParams();
  const apiKey = "YOUR_TMDB_API_KEY"; // replace with valid TMDb API key
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.themoviedb.org/3/search/person?api_key=${apiKey}&query=${encodeURIComponent(name)}`
        );
        const data = await res.json();

        if (data.results && data.results.length > 0) {
          setInfo(data.results[0]);
        } else {
          setInfo(null);
        }
      } catch (err) {
        console.error(err);
        setInfo(null);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [name]);

  if (loading) return <p>Loading actor info...</p>;
  if (!info) return <p>Actor not found.</p>;

  return (
    <div className="actor-page">
      <h1>{info.name}</h1>
      <img
        src={info.profile_path ? `https://image.tmdb.org/t/p/w500${info.profile_path}` : "/placeholder.png"}
        alt={info.name}
      />
      <p>Known for: {info.known_for_department}</p>
      <p>Popularity: {info.popularity}</p>
    </div>
  );
}
