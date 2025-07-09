import './home.css';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


const API_KEY = 'd99e39c30087b55bf7fe73c477e7012d';
const BASE_URL = 'https://api.themoviedb.org/3';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Debounced auto search
  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!searchTerm.trim()) {
        setSearchResults([]);
        return;
      }

      try {
        const res = await fetch(`${BASE_URL}/search/multi?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(searchTerm)}`);
        const data = await res.json();
        if (res.ok) {
          const tvOnly = data.results.filter((item) => item.media_type === 'tv');
          setSearchResults(tvOnly);
        } else {
          setSearchResults([]);
        }
      } catch (error) {
        console.error('Search error:', error);
        setSearchResults([]);
      }
    };

    const delaySearch = setTimeout(fetchSearchResults, 500); // debounce
    return () => clearTimeout(delaySearch);
  }, [searchTerm]);

  return (
    <div>
      {/* === Navigation === */}
      <nav>
        <ul className="nav-links">
          <li><a href="/language">Browse By Language</a></li>
          <li><a href="/genre">Genre</a></li>
          <li><a href="/pricing">Pricing</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/tvshows">TV Shows</a></li>
          <li><a href="/subscription">Subscription</a></li>
        </ul>
      </nav>

      {/* === Hero Section === */}
      <div className="home-container">
        <div className="home-top">
         <h1 className="home-title" style={{ textAlign: 'center' }}>
  Your gateway to <br />
  <span className="shine-text">
    Addictive Series & Timeless Classics
    <span className="shine-overlay" />
  </span>
</h1>



          {/* === Search Bar with X button === */}
          <div
  className="search-wrapper"
  style={{ position: 'relative', width: '380px', margin: '1rem auto' }}
>
  <input
    type="text"
    placeholder="Search TV shows..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="search-input"
    style={{
      width: '100%',
      padding: '0.5rem 1rem 0.5rem 1rem',
      backgroundColor: 'rgba(138, 123, 123, 0.5)',
      borderRadius: '30px',
      border: '1px solid #ccc',
      color: 'white',
      fontSize: '1rem',
      backdropFilter: 'blur(3px)',
    }}
            />
            {searchTerm && (
              <button
                className="clear-btn"
                onClick={() => setSearchTerm('')}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  fontSize: '1.2rem',
                  color: '#000',
                  cursor: 'pointer'
                }}
              >
                &times;
              </button>
            )}
          </div>

          {/* === App Promo Section === */}
          {/* === App Promo Section (Only show if no searchTerm) === */}
{!searchTerm && (
  <div className="app-section">
    <img src="../assets/apple.png" alt="App" className="app-image" />
    <img src="../assets/mobile.png" alt="App" className="app-image" />
    <p>Download the BingeShow in any OS</p>
  </div>
)}

        </div>

        {/* === Search Results === */}
        {searchTerm && (
          <div className="search-results">
            <h2>
              Search Results for <span style={{ color: '#00e5ff' }}>"{searchTerm}"</span>
            </h2>
            <div className="popular-top10">
              {searchResults.length > 0 ? (
  searchResults.map((show) => (
    <Link
      to={`/tv/${show.id}`}
      key={show.id}
      className="popular-card"
      style={{
        display: 'block',
        textDecoration: 'none',
        color: 'inherit',
        cursor: 'pointer',
      }}
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
        alt={show.name || show.original_name}
        style={{ borderRadius: '10px', width: '100%' }}
      />
      <p style={{ textAlign: 'center', marginTop: '8px' }}>
        {show.name || show.original_name}
      </p>
    </Link>
  ))
) : (
  <p style={{ color: '#ccc', marginTop: '1rem' }}>
    No results found for "{searchTerm}"
  </p>
)}

            </div>
            
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;