// src/components/ReviewList.jsx
import React from 'react';
import { auth } from '../services/firebase';

const ReviewList = ({ reviews, onEdit, onDelete }) => {
  const currentUser = auth.currentUser;

  // Helper to format timestamp safely
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Just now';
    try {
      return timestamp.toDate().toLocaleString();
    } catch (e) {
      return 'Invalid date';
    }
  };

  return (
    <div className="mt-4">
      <h4>Reviews ({reviews.length})</h4>
      {reviews.length === 0 ? (
        <p className="text-muted">No reviews yet. Be the first!</p>
      ) : (
        reviews.map((review) => (
          <div key={review.id} className="card mb-3">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <div className="text-warning">
                    {'⭐'.repeat(Math.min(review.rating, 5))}
                  </div>
                  <p className="mt-2 mb-1">{review.comment}</p>
                  <small className="text-muted">
                    {formatTimestamp(review.timestamp)}
                  </small>
                </div>
                {currentUser?.uid === review.userId && (
                  <div className="btn-group" role="group" aria-label="Review actions">
                    <button
                      className="btn btn-sm btn-outline-warning"
                      onClick={() => onEdit(review)}
                      title="Edit review"
                      aria-label="Edit review"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(review.id)}
                      title="Delete review"
                      aria-label="Delete review"
                    >
                      🗑️
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ReviewList;