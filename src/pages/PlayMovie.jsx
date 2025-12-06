import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function PlayMovie() {
  const { title } = useParams(); // from /play/:title
  const decodedTitle = decodeURIComponent(title || "");
  const navigate = useNavigate();

  // which query is currently playing
  const [query, setQuery] = useState(decodedTitle + " trailer");
  // change key to force iframe reload when query changes
  const iframeKey = query;

  useEffect(() => {
    document.title = decodedTitle ? `${decodedTitle} — Player` : "Movie Player";
  }, [decodedTitle]);

  // build embed url using YouTube search list (works as "playlist" of search results)
  const buildEmbed = (q) =>
    `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(q)}&autoplay=1&rel=0`;

  const suggestions = [
    decodedTitle + " official trailer",
    decodedTitle + " trailer 2",
    decodedTitle + " behind the scenes",
    decodedTitle + " clip",
    decodedTitle + " teaser",
  ];

  return (
    <div className="player-page fade-in">
      <div className="player-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1 className="player-title">{decodedTitle}</h1>
      </div>

      <div className="player-wrapper">
        <div className="video-shell">
          <iframe
            key={iframeKey}
            title={decodedTitle + " trailer"}
            src={buildEmbed(query)}
            frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>

        <aside className="suggestions">
          <h3>Auto suggestions</h3>
          <p className="small">Click a suggestion to switch the player (autoplay).</p>
          <ul>
            {suggestions.map((s, i) => (
              <li key={i}>
                <button
                  className={`suggestion-btn ${s === query ? "active" : ""}`}
                  onClick={() => setQuery(s)}
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>

          <div className="more-links">
            <p className="small">Open full YouTube search</p>
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                decodedTitle + " trailer"
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Open on YouTube
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
