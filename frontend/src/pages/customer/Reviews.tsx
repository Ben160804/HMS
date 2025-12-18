import React, { useState } from 'react';
import { useHotel } from '../../context/HotelContext';
import { Star, Send, CheckCircle } from 'lucide-react';
import './Reviews.css';

const Reviews: React.FC = () => {
  const { state, dispatch } = useHotel();
  const [newReview, setNewReview] = useState({
    guestName: '',
    rating: 0,
    comment: '',
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.guestName && newReview.rating > 0 && newReview.comment) {
      const review = {
        id: Date.now().toString(),
        guestName: newReview.guestName,
        rating: newReview.rating,
        comment: newReview.comment,
        date: new Date().toISOString().split('T')[0],
        verified: false,
      };
      
      dispatch({ type: 'ADD_REVIEW', payload: review });
      setNewReview({ guestName: '', rating: 0, comment: '' });
      alert('Thank you for your review! It will be published after verification.');
    }
  };

  const renderStars = (rating: number, interactive: boolean = false) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? 'button' : undefined}
            className={`star ${star <= rating ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
            onClick={interactive ? () => setNewReview({ ...newReview, rating: star }) : undefined}
            disabled={!interactive}
          >
            <Star size={20} fill="currentColor" />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="reviews">
      <div className="container">
        {/* Hero Section */}
        <div className="reviews-hero">
          <div className="hero-content">
            <h1 className="hero-title">Guest Reviews</h1>
            <p className="hero-subtitle">
              Discover what our valued guests say about their SereneScape experience
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">4.9</div>
                <div className="stat-label">Average Rating</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{state.reviews.length}</div>
                <div className="stat-label">Total Reviews</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">98%</div>
                <div className="stat-label">Would Recommend</div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <div className="section-header">
            <h2 className="section-title">What Our Guests Say</h2>
            <p className="section-subtitle">
              Real experiences from real guests who have stayed with us
            </p>
          </div>

          <div className="reviews-grid">
            {state.reviews.map((review, index) => (
              <div key={review.id} className="review-card" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="review-card-header">
                  <div className="reviewer-avatar">
                    <span>{review.guestName.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="reviewer-info">
                    <h3 className="reviewer-name">{review.guestName}</h3>
                    <div className="review-meta">
                      {renderStars(review.rating)}
                      <span className="review-date">{review.date}</span>
                    </div>
                    {review.verified && (
                      <div className="verified-badge">
                        <CheckCircle size={14} />
                        <span>Verified Stay</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="review-content">
                  <p className="review-comment">{review.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review Form Section */}
        <div className="review-form-section">
          <div className="form-container">
            <div className="form-header">
              <h2 className="form-title">Share Your Experience</h2>
              <p className="form-subtitle">
                Help future guests by sharing your SereneScape experience
              </p>
            </div>
            
            <div className="form-card">
              <form onSubmit={handleSubmitReview} className="review-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="guestName" className="form-label">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="guestName"
                      name="guestName"
                      className="form-input"
                      placeholder="Enter your full name"
                      value={newReview.guestName}
                      onChange={(e) => setNewReview({ ...newReview, guestName: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Your Rating</label>
                    <div className="rating-section">
                      {renderStars(newReview.rating, true)}
                      <span className="rating-text">
                        {newReview.rating > 0 && (
                          <>
                            {newReview.rating === 1 && 'Poor'}
                            {newReview.rating === 2 && 'Fair'}
                            {newReview.rating === 3 && 'Good'}
                            {newReview.rating === 4 && 'Great'}
                            {newReview.rating === 5 && 'Excellent'}
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="comment" className="form-label">
                    Your Review
                  </label>
                  <textarea
                    id="comment"
                    name="comment"
                    className="form-textarea"
                    rows={6}
                    placeholder="Tell us about your stay - what did you love most? Any suggestions for improvement?"
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    required
                  />
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary submit-btn">
                    <Send size={18} />
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
