
function Filter({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter
}) {
  return (
    <div className="filter-container">
      <input
        type="text"
        placeholder="Search movies by title..."
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <select
        value={ratingFilter}
        onChange={(e) => setRatingFilter(e.target.value)}
      >
        <option value="0">All ratings</option>
        <option value="5">5+ stars</option>
        <option value="7">7+ stars</option>
        <option value="8">8+ stars</option>
        <option value="9">9+ stars</option>
      </select>
    </div>
  );
}

export default Filter;
