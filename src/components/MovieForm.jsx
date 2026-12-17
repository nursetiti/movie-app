
import { useState, useEffect } from "react";

function MovieForm({ onSubmit, editingMovie, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: ""
  });

  useEffect(() => {
    if (editingMovie) {
      setFormData({
        title: editingMovie.title,
        description: editingMovie.description,
        posterURL: editingMovie.posterURL,
        rating: editingMovie.rating
      });
    }
  }, [editingMovie]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      ...formData,
      rating: Number(formData.rating)
    });

    setFormData({
      title: "",
      description: "",
      posterURL: "",
      rating: ""
    });
  }

  return (
    <form onSubmit={handleSubmit} className="movie-form">
      <h2>{editingMovie ? "Edit Movie" : "Add New Movie"}</h2>

      <input
        type="text"
        name="title"
        placeholder="Movie title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Movie description"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <input
        type="url"
        name="posterURL"
        placeholder="Poster image URL"
        value={formData.posterURL}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="rating"
        placeholder="Rating (0-10)"
        min="0"
        max="10"
        step="0.1"
        value={formData.rating}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {editingMovie ? "Update Movie" : "Add Movie"}
      </button>

      {editingMovie && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default MovieForm;
