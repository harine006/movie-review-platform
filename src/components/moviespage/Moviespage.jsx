import React, { useEffect, useState } from "react";
import { fetchMCUMovies, fetchDisneyMovies, fetchGenres } from "../../api/tmdbApi";
import "./moviespage.css";

const MoviesPage = () => {
  const [mcuMovies, setMcuMovies] = useState([]);
  const [disneyMovies, setDisneyMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
  fetchGenres()
    .then((data) => console.log('Genres:', data.genres))
    .catch((err) => console.error(err));
}, []);

  return (
    <div className="movies-container">
      <h2>MCU Movies</h2>
      <div className="movies-grid">
        {mcuMovies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
            <p>{movie.title}</p>
          </div>
        ))}
      </div>

      <h2>Disney Movies</h2>
      <div className="movies-grid">
        {disneyMovies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
            <p>{movie.title}</p>
          </div>
        ))}
      </div>

      <h2>Genres</h2>
      <ul className="genres-list">
        {genres.map((genre) => (
          <li key={genre.id}>{genre.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default MoviesPage;