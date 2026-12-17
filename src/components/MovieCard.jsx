function MovieCard({ movie, onEdit, onDelete }) {
  return (
    <div className="movie-card">
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="movie-poster"
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>{movie.description}</p>

        <p className="movie-rating">
          ⭐ {movie.rating}/10
        </p>

        <div className="movie-actions">
          <button onClick={() => onEdit(movie)}>
            Edit
          </button>

          <button onClick={() => onDelete(movie.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
