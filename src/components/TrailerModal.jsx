function TrailerModal({ trailerId, onClose }) {
  if (!trailerId) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal">
        <iframe
          src={`https://www.youtube.com/embed/${trailerId}?autoplay=1`}
          allow="autoplay"
        />
      </div>
    </div>
  );
}

export default TrailerModal;
