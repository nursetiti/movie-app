
import { useState, useEffect } from "react";

import MovieCard from "./components/MovieCard";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import MovieForm from "./components/MovieForm";

import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("0");

  const [editingMovie, setEditingMovie] = useState(null);

  // Load movies from localStorage
  useEffect(() => {
    const savedMovies = localStorage.getItem("movies");

    if (savedMovies) {
      setMovies(JSON.parse(savedMovies));
    }
  }, []);

  // Save movies whenever the list changes
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  // Add or update a movie
  function handleMovieSubmit(movieData) {
    if (editingMovie) {
      setMovies((prevMovies) =>
        prevMovies.map((movie) =>
          movie.id === editingMovie.id
            ? { ...movie, ...movieData }
            : movie
        )
      );

      setEditingMovie(null);
    } else {
      const newMovie = {
        id: Date.now(),
        ...movieData
      };

      setMovies((prevMovies) => [...prevMovies, newMovie]);
    }
  }

  // Delete a movie
  function handleDelete(id) {
    setMovies((prevMovies) =>
      prevMovies.filter((movie) => movie.id !== id)
    );
  }

  // Select movie to edit
  function handleEdit(movie) {
    setEditingMovie(movie);
  }

  // Filter movies
  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());

    const matchesRating =
      movie.rating >= Number(ratingFilter);

    return matchesTitle && matchesRating;
  });

  return (
    <div className="app">
      <header>
        <h1>🎬 My Movie Collection</h1>
        <p>Keep track of your favourite movies and shows.</p>
      </header>

      <MovieForm
        onSubmit={handleMovieSubmit}
        editingMovie={editingMovie}
        onCancel={() => setEditingMovie(null)}
      />

      <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
      />

      <MovieList
        movies={filteredMovies}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
