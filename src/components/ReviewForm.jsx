// src/components/ReviewForm.jsx
import React, { useState } from 'react';

const ReviewForm = ({ onSubmit, initialData = null }) => {
  const [rating, setRating] = useState(initialData?.rating || 5);
  const [comment, setComment] = useState(initialData?.comment || '');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedComment = comment.trim();
    
    if (!trimmedComment) {
      setError('Review comment cannot be empty.');
      return;
    }
    
    if (trimmedComment.length < 10) {
      setError('Review must be at least 10 characters long.');
      return;
    }

    setError('');
    onSubmit({ rating: Number(rating), comment: trimmedComment });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-3 border rounded bg-light">
      <div className="mb-3">
        <label className="form-label fw-bold">Rating</label>
        <div className="d-flex gap-2 align-items-center">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              type="button"
              className={`btn ${rating >= num ? 'btn-warning' : 'btn-outline-secondary'}`}
              onClick={() => setRating(num)}
              aria-label={`Rate ${num} stars`}
            >
              ⭐
            </button>
          ))}
          <span className="ms-2 fw-bold">{rating}/5</span>
        </div>
      </div>
      <div className="mb-3">
        <label htmlFor="review-comment" className="form-label fw-bold">
          Your Review
        </label>
        <textarea
          id="review-comment"
          className="form-control"
          rows="4"
          value={comment}
          onChange={(e) => {
            setComment(e.target.value);
            if (error) setError(''); // Clear error on change
          }}
          placeholder="Write your honest opinion (min. 10 characters)..."
          required
        />
        {error && <div className="text-danger mt-1">{error}</div>}
      </div>
      <button type="submit" className="btn btn-success">
        {initialData ? 'Update Review' : 'Submit Review'}
      </button>
    </form>
  );
};

export default ReviewForm;