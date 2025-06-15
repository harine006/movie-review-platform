import './home.css';
import React, { useState, useEffect } from 'react';
import { fetchMCUMovies, fetchDisneyMovies, fetchGenres, fetchPopularMovies, fetchDCMovies } from '../../api/tmdbApi';
const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const [mcuMovies, setMcuMovies] = useState([]);
const [disneyMovies, setDisneyMovies] = useState([]);
const [popularMovies, setPopularMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  
  const [dcMovies, setDcMovies] = useState([]);

  useEffect(() => {
  fetchMCUMovies().then((data) => {
  console.log('MCU Data:', data);
  if (data && Array.isArray(data.parts)) {
    setMcuMovies(data.parts);
  } else {
    setMcuMovies([]);
  }
});
  fetchDisneyMovies().then((data) => setDisneyMovies(data.results));
  fetchGenres().then((data) => setGenres(data.genres));
  fetchPopularMovies().then((data) => setPopularMovies(data.results));
  fetchDCMovies().then((data) => setDcMovies(data.results));
}, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm);
  };

  return (
    <div className="home-container">
      <div className="home-top">
        <h1 className="home-title">Welcome to experience the <br /><span style={{ color: 'rgb(76, 0, 255)' }}>Cinematic Universe</span></h1>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search movies, characters..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">Search</button>
        </form>

        {/* === DISPLAY MCU Movies === */}
        <div className="section">
  <h2>MCU Movies</h2>
  <div className="movies-grid">
    {Array.isArray(mcuMovies) && mcuMovies.length > 0 ? (
      mcuMovies.map((movie) => (
        <div key={movie.id} className="movie-card">
          <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
          <p>{movie.title}</p>
        </div>
      ))
    ) : (
      <p>No MCU Movies Found</p>
    )}
  </div>
</div>

        {/* === DISPLAY DC Universe Movies === */}
<div className="section">
  <h2>DC Universe Movies</h2>
  <div className="movies-grid">
    {dcMovies.map((movie) => (
      <div key={movie.id} className="movie-card">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <p>{movie.title}</p>
      </div>
    ))}
  </div>
</div>

        {/* === DISPLAY Disney Movies === */}
        <div className="section">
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
        </div>

      

        {/* === Popular Section === */}
       <div className="section">
  <h2>Top 10 Popular Universe</h2>
  <div className="popular-top10">
    {popularMovies.slice(0, 10).map((movie, index) => (
      <div key={movie.id} className="popular-card">
        <span className="popular-rank">{index + 1}</span>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
      </div>
    ))}
  </div>
</div>


        {/* === DISPLAY Genres === */}
        <div className="section">
          <h2>Genres</h2>
          <ul className="genres-list">
            {genres.map((genre) => (
              <li key={genre.id}>{genre.name}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Home;