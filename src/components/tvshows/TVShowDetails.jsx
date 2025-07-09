import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchTVShowDetails, fetchTVShowReviews } from '../../api/tmdbApi';
import './TVShows.css';

const TVShowDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // ✅ move this here
  const [show, setShow] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const loadDetails = async () => {
      const details = await fetchTVShowDetails(id);
      const reviewData = await fetchTVShowReviews(id);
      setShow(details);
      setReviews(reviewData.results);
    };

    loadDetails();
  }, [id]);

  if (!show) return <p>Loading...</p>;

  return (
    <div className="tv-details">
      {/* 🔙 Back Button */}
      <button
        className="home-back-btn"
        onClick={() => navigate('/tvshows')}
      >
        ←
      </button>

      <h2>{show.name}</h2>
      <img
        className="tv-poster"
        src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
        alt={show.name}
      />

      <div className="info-box">
        <p>{show.overview}</p>
      </div>

      <h3>Reviews</h3>
      <div className="reviews-box">
        {reviews.length === 0 ? (
          <p>No reviews available.</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="review">
              <h4>{review.author}</h4>
              <p>{review.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TVShowDetails;
