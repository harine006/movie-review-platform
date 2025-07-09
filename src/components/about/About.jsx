import React from 'react';
import './About.css';
import { useNavigate, Link } from 'react-router-dom';


const About = () => {
    const navigate = useNavigate();
  return (
    
    <div className="about-page">
  {/* nav must come here */}
  <nav>
    <ul className="nav-links">
      <li><a href="/home">Home</a></li>
      <li><a href="/language">Browse By Language</a></li>
      <li><a href="/genre">Genre</a></li>
       <li><a href="/pricing">Pricing</a></li>
      <li><a href="/tvshows">TV Shows</a></li>
      <li><a href="/subscription">Subscription</a></li>
    </ul>
  </nav>

      
        <button
            className="home-back-btn"
            onClick={() => navigate('/home')}
        >
            ←
        </button>
      {/* === Hero Section === */}
      <section className="about-hero">
        <h1>Welcome to BingeShow</h1>
        <p>Where stories come alive, one binge at a time.</p>
      </section>



      {/* === Vision Section === */}
      <section className="about-vision">
        <h2>🎯 Our Vision</h2>
        <p>
          To create an immersive, fun, and user-first streaming experience for fans of all genres and generations.
        </p>
      </section>

      {/* === Features Section === */}
      <section className="about-features">
        <h2>🚀 What Makes Us Binge-Worthy?</h2>
        <div className="features-grid">
          <div className="feature-card">🔥 Top Trending Shows</div>
          <div className="feature-card">🎥 Originals You’ll Love</div>
          <div className="feature-card">📱 Seamless Multi-Device Viewing</div>
          <div className="feature-card">🔍 Smart Search & Recommendations</div>
        </div>
      </section>

      {/* === Team Section === */}
      <section className="about-team">
        <h2>👩‍💻 Meet the Creators</h2>
        <div className="team-grid">
          <div className="team-member">
           
            <h4>Harine GK</h4>
            <p>Frontend Designer</p>
          </div>
          <div className="team-member">

            <h4>Alex S</h4>
            <p>Backend Developer</p>
          </div>
          <div className="team-member">

            <h4>Riya M</h4>
            <p>UI/UX Specialist</p>
          </div>
        </div>
      </section>

      {/* === Testimonials Section === */}
      <section className="about-testimonials">
        <h2>💬 What Our Bingers Say</h2>
        <div className="testimonials-grid">
          <blockquote>
            “Never knew I needed this platform until I started using it!” <span>- Arjun K.</span>
          </blockquote>
          <blockquote>
            “Smooth UI, great recommendations. Just love it.” <span>- Sneha D.</span>
          </blockquote>
        </div>
      </section>

      {/* === CTA Section === */}
      <section className="about-cta">
        <h2>Start Your Binge Journey Now</h2>
        <button className="cta-button" onClick={() => navigate('/tvshows')}>
            Explore TV Shows
            </button>

      </section>
    </div>
  );
};

export default About;
