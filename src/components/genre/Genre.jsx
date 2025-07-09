import React from 'react';
import './Genre.css';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const Genre = () => {
const navigate = useNavigate();

    return (
        <div className="genre-container">
        <button
            className="home-back-btn"
            onClick={() => navigate('/home')}
        >
            ←
        </button>
    
        <h1 className="genre-heading">Explore Genres</h1>

        <nav>
        <ul className="nav-links">
          <li><a href="/home">Home</a></li>
          <li><a href="/language">Browse By Language</a></li>
          <li><a href="/pricing">Pricing</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/tvshows">TV Shows</a></li>
          <li><a href="/subscription">Subscription</a></li>
        </ul>
      </nav>

        <div className="genre-list">
            <Link to="/tvshows?genre=action" className="genre-item">Action</Link>
            <Link to="/tvshows?genre=comedy" className="genre-item">Comedy</Link>
            <Link to="/tvshows?genre=drama" className="genre-item">Drama</Link>
            <Link to="/tvshows?genre=horror" className="genre-item">Horror</Link>
            <Link to="/tvshows?genre=scifi" className="genre-item">Sci-Fi</Link>
            <Link to="/tvshows?genre=romance" className="genre-item">Romance</Link>
        </div>
        </div>
    );
}
export default Genre;