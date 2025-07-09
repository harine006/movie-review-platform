// src/pages/Pricing.jsx
import React from 'react';
import './Pricing.css';
import { useNavigate } from 'react-router-dom';

const plans = [
  {
    name: 'Mobile',
    price: '₹149',
    duration: '3 Months',
    perMonth: '₹50 per month',
    features: ['1 Device', 'Mobile Only', 'With Ads', 'HD 720p', 'Stereo'],
  },
  {
    name: 'Super',
    price: '₹299',
    duration: '3 Months',
    perMonth: '₹100 per month',
    features: ['2 Devices', 'TV, Laptop & Mobile', 'With Ads', 'Full HD 1080p', 'Dolby Atmos'],
  },
  {
    name: 'Premium',
    price: '₹1499',
    duration: '1 Year',
    perMonth: '₹125 per month',
    features: ['4 Devices', 'All Platforms', 'No Ads', '4K Ultra HD', 'Dolby Atmos'],
  },
];

const Pricing = () => {
  const navigate = useNavigate(); // ✅ define it here

  return (
    <div className="pricing-container">
      <button
        className="home-back-btn"
        onClick={() => navigate('/home')}
      >
        ←
      </button>

      <nav>
        <ul className="nav-links">
          <li><a href="/home">Home</a></li>
          <li><a href="/language">Browse By Language</a></li>
          <li><a href="/genre">Genre</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/tvshows">TV Shows</a></li>
          <li><a href="/subscription">Subscription</a></li>
        </ul>
      </nav>

      <h2>Choose Your Plan</h2>

      <div className="pricing-grid">
        {plans.map((plan, index) => (
          <div key={index} className={`plan-card ${plan.name.toLowerCase()}`}>
            <h3>{plan.name}</h3>
            <div className="plan-price">{plan.price}</div>
            <div className="plan-duration">{plan.duration}</div>
            <div className="per-month">{plan.perMonth}</div>
            <ul className="features-list">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
