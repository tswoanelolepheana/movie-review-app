import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // ✅ FIXED: Added Link import
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import { getUserReviews, deleteReview } from '../services/reviewService';
import { getMovieById } from '../services/tmdbService';

const MyReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [movies, setMovies] = useState({});
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Track authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate('/login', { state: { from: '/my-reviews' } });
      } else {
        setUser(currentUser);
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Load reviews for the logged-in user
  useEffect(() => {
    if (!user) return;
    const unsub = getUserReviews((data) => {
      setReviews(data);
      setLoading(false);
    });
    return () => unsub();
  }, [user]);

  // Fetch related movie titles
  useEffect(() => {
    const fetchMovieTitles = async () => {
      for (const review of reviews) {
        if (review.itemType === 'movie' && review.itemId && !movies[review.itemId]) {
          try {
            const movie = await getMovieById(review.itemId);
            setMovies((prev) => ({
              ...prev,
              [review.itemId]: movie.title || 'Unknown Movie',
            }));
          } catch {
            setMovies((prev) => ({
              ...prev,
              [review.itemId]: 'Error Loading',
            }));
          }
        }
      }
    };
    if (reviews.length > 0) fetchMovieTitles();
  }, [reviews, movies]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteReview(id);
      } catch (err) {
        alert('Failed to delete review: ' + err.message);
      }
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status" />
        <p>Loading your reviews...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>My Reviews</h2>
      {reviews.length === 0 ? (
        <p className="text-muted mt-3">
          You haven't written any reviews yet. <Link to="/browse">Browse movies</Link> to get started!
        </p>
      ) : (
        <div className="list-group mt-3">
          {reviews.map((review) => (
            <div key={review.id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h5
                    style={{ cursor: 'pointer', color: '#0d6efd' }}
                    onClick={() => navigate(`/item/${review.itemId}`)}
                  >
                    {movies[review.itemId] || 'Loading...'}
                  </h5>
                  <p className="mb-1">{review.comment}</p>
                  <small className="text-muted">
                    {review.rating} ⭐ •{' '}
                    {review.timestamp?.toDate
                      ? review.timestamp.toDate().toLocaleString()
                      : 'Just now'}
                  </small>
                </div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(review.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReviews;
