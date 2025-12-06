function Pagination({ currentPage, onPageChange }) {
  return (
    <div className="pagination">
      <button 
        disabled={currentPage === 1} 
        onClick={() => onPageChange(currentPage - 1)}
      >
        ⬅ Prev
      </button>

      <span>Page {currentPage}</span>
        <Pagination currentPage={page} onPageChange={changePage} />

      <button onClick={() => onPageChange(currentPage + 1)}>
        Next ➡
      </button>
    </div>
  );
}

export default Pagination;
