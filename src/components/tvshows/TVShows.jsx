import React, { useEffect, useState } from 'react';
import './TVShows.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const TVShows = () => {
  const [shows, setShows] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const API_KEY = 'd99e39c30087b55bf7fe73c477e7012d';
  const BASE_URL = 'https://api.themoviedb.org/3';

  const genreMap = {
    action: 10759,
    comedy: 35,
    drama: 18,
    horror: 27,
    scifi: 10765,
    romance: 10749,
  };

  const languageNameMap = {
    en: 'English',
    hi: 'Hindi',
    ta: 'Tamil',
    te: 'Telugu',
    ko: 'Korean',
    ja: 'Japanese',
  };

  const getQueryParam = (param) => new URLSearchParams(location.search).get(param);

  const fetchFilteredShows = async (genre, language) => {
    const genreId = genreMap[genre?.toLowerCase()];
    let url = `${BASE_URL}/discover/tv?api_key=${API_KEY}`;

    if (genreId) url += `&with_genres=${genreId}`;
    if (language) url += `&with_original_language=${language}`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setShows(data.results);
    } catch (err) {
      console.error('Failed to fetch filtered shows:', err);
    }
  };

  const loadPopularTV = async () => {
    try {
      const res = await fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US&page=1`);
      const data = await res.json();
      setShows(data.results);
    } catch (err) {
      console.error('Failed to fetch popular shows:', err);
    }
  };

  useEffect(() => {
    const genre = getQueryParam('genre');
    const language = getQueryParam('language');

    if (searchTerm.trim() !== '') return;

    if (genre || language) {
      fetchFilteredShows(genre, language);
    } else {
      loadPopularTV();
    }
  }, [location.search]);

  useEffect(() => {
    const genre = getQueryParam('genre');
    const language = getQueryParam('language');

    const fetchSearchResults = async () => {
      if (searchTerm.trim() === '') {
        if (genre || language) {
          fetchFilteredShows(genre, language);
        } else {
          loadPopularTV();
        }
        return;
      }

      try {
        const res = await fetch(
          `${BASE_URL}/search/tv?api_key=${API_KEY}&language=en-US&query=${searchTerm}`
        );
        const data = await res.json();
        let filteredResults = data.results;

        // Apply genre filter
        if (genre) {
          const genreId = genreMap[genre.toLowerCase()];
          filteredResults = filteredResults.filter((show) =>
            show.genre_ids.includes(genreId)
          );
        }

        // Apply language filter strictly
        if (language) {
          filteredResults = filteredResults.filter(
            (show) => show.original_language === language
          );
        }

        setShows(filteredResults);
      } catch (err) {
        console.error('Search error:', err);
      }
    };

    const debounce = setTimeout(fetchSearchResults, 500);
    return () => clearTimeout(debounce);
  }, [searchTerm, location.search]);

  const genreTitle = getQueryParam('genre');
  const languageTitle = getQueryParam('language');

  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const getTitle = () => {
    if (searchTerm) return `Search Results for "${searchTerm}"`;

    const genreText = genreTitle ? `Genre: ${capitalize(genreTitle)}` : '';
    const languageText = languageTitle
      ? `Language: ${languageNameMap[languageTitle] || languageTitle.toUpperCase()}`
      : '';

    if (genreText && languageText) return `${genreText} | ${languageText}`;
    return genreText || languageText || 'Popular TV Shows';
  };

  return (
    <div className="tvshows-container">
      {/* Navigation */}
      <nav>
        <ul className="nav-links">
          <li><a href="/home">Home</a></li>
          <li><a href="/language">Browse By Language</a></li>
          <li><a href="/genre">Genre</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/subscription">Subscription</a></li>
        </ul>
      </nav>

      {/* Back Button */}
      <button className="home-back-btn" onClick={() => {
        const genre = getQueryParam('genre');
        const language = getQueryParam('language');
        if (genre) {
          navigate('/genre');
        } else if (language) {
          navigate('/language');
        } else {
          navigate('/home');
        }
      }}>
        ←
      </button>

      {/* Search */}
      <div className="tv-search-bar">
        <div className="search-wrapper" style={{ position: 'relative', width: '280px', margin: '1rem auto' }}>
          <input
            type="text"
            placeholder="Search TV shows..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem 1rem',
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
              type="button"
              className="clear-btn"
              onClick={() => setSearchTerm('')}
              style={{
                position: 'absolute',
                left: '17rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '1.2rem',
                cursor: 'pointer',
              }}
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Title */}
      <h2 style={{ color: 'white', textAlign: 'center' }}>{getTitle()}</h2>

      {/* Show Grid */}
      <div className="tv-grid">
        {shows && shows.length > 0 ? (
          shows.map((show) => (
            <Link to={`/tv/${show.id}`} key={show.id} className="tv-card">
              <img
                src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                alt={show.name}
              />
              <p>{show.name}</p>
            </Link>
          ))
        ) : (
          <p style={{ color: 'white', marginTop: '2rem', textAlign: 'center' }}>
            No results found.
          </p>
        )}
      </div>
    </div>
  );
};

export default TVShows;
