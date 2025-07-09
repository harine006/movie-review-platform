import React from 'react';
import './Language.css';
import { useNavigate, Link } from 'react-router-dom';

const Language = () => {
  const navigate = useNavigate();

  return (
    <div className="language-container">
      <button className="home-back-btn" onClick={() => navigate('/home')}>
        ←
      </button>
      <h1 className="language-heading">Browse by Language</h1>

      <div className="language-list">
        <Link to="/tvshows?language=en" className="language-item">English</Link>
        <Link to="/tvshows?language=hi" className="language-item">Hindi</Link>
        <Link to="/tvshows?language=ta" className="language-item">Tamil</Link>
        <Link to="/tvshows?language=te" className="language-item">Telugu</Link>
        <Link to="/tvshows?language=ko" className="language-item">Korean</Link>
        <Link to="/tvshows?language=ja" className="language-item">Japanese</Link>
      </div>

      <nav>
        <ul className="nav-links">
          <li><a href="/home">Home</a></li>
          <li><a href="/genre">Genre</a></li>
          <li><a href="/pricing">Pricing</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/tvshows">TV Shows</a></li>
          <li><a href="/subscription">Subscription</a></li>
        </ul>
      </nav>
    </div>
  );
};

export default Language;
