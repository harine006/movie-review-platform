// Subscription.jsx
import React from 'react';
import './Subscription.css';
import { useNavigate } from 'react-router-dom';

const Subscription = () => {
  const navigate = useNavigate();

  return (
    <div className="subscription-container">


      <nav>
        <ul className="nav-links">
          <li><a href="/home">Home</a></li>
          <li><a href="/language">Browse By Language</a></li>
          <li><a href="/genre">Genre</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/tvshows">TV Shows</a></li>
         
        </ul>
      </nav> 
      <button
        className="home-back-btn"
        onClick={() => navigate('/home')}
      >
        ←
      </button>

      <h1 className="subscription-heading">Enjoy More with a BingeShow Subscription</h1>

      {/* === Benefits Section === */}
      <section className="subscription-benefits">
        <h2>Why Subscribe?</h2>
        <ul>
          <li>✔️ Unlimited access to TV shows and originals</li>
          <li>✔️ Early access to new episodes</li>
          <li>✔️ Watch on any device anytime</li>
          <li>✔️ Download and watch offline</li>
          <li>✔️ Priority customer support</li>
        </ul>
      </section>

      {/* === Gifting Section === */}
      <section className="gift-subscription">
        <h2>🎁 Gift BingeShow</h2>
        <p>Surprise your friends and family with premium entertainment!</p>
        <button className="gift-button">Send a Gift</button>
      </section>

      <section className="subscription-plans">
        <p>Go to Pricing to see the plans</p>
        <button className="pricing-button" onClick={() => navigate('/pricing')}>
          View Plans
        </button>
      </section>

      {/* === Help Section === */}
      <section className="subscription-help">
        <h2>Need Help?</h2>
        <p>📞 Call us: <strong>1800-123-4567</strong></p>
        <p>📧 Email: <strong>support@bingeshow.com</strong></p>
      </section>
    </div>
  );
};

export default Subscription;
