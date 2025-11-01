// src/pages/ItemDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieById } from '../services/tmdbService';
import ReviewForm from '../components/ReviewForm';
import ReviewList from '../components/ReviewList';
import { addReview, updateReview, deleteReview, getReviewsByItemId } from '../services/reviewService';
import { auth } from '../services/firebase';

const ItemDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieById(id);
        if (data.success === false) {
          setError('Movie not found.');
          return;
        }
        setMovie(data);
      } catch (err) {
        setError('Failed to load movie.');
      }
    };

    fetchMovie();
    const unsubscribe = getReviewsByItemId(id, setReviews);
    return () => unsubscribe();
  }, [id]);

  const handleReviewSubmit = async (reviewData) => {
    try {
      if (!auth.currentUser) {
        setError('Please log in.');
        return;
      }
      if (editingReview) {
        await updateReview(editingReview.id, reviewData);
        setEditingReview(null);
      } else {
        await addReview({
          ...reviewData,
          itemId: String(id),
          itemType: 'movie'
        });
      }
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to save review.');
    }
  };

  const handleEdit = (review) => setEditingReview(review);
  const handleDelete = (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      deleteReview(reviewId).catch(err => setError(err.message));
    }
  };

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  if (!movie) {
    return <div className="container mt-5">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <img
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` // ✅ FIXED: NO extra spaces
                : 'https://via.placeholder.com/500x750?text=No+Image'
            }
            className="img-fluid rounded"
            alt={movie.title}
          />
        </div>
        <div className="col-md-8">
          <h1>{movie.title} ({movie.release_date?.split('-')[0]})</h1>
          <p>{movie.overview}</p>
          <p><strong>Rating:</strong> {movie.vote_average}/10</p>
        </div>
      </div>
      <hr className="my-4" />
      {auth.currentUser ? (
        <ReviewForm onSubmit={handleReviewSubmit} initialData={editingReview} />
      ) : (
        <p className="text-info">Log in to write a review.</p>
      )}
      {error && <div className="alert alert-danger">{error}</div>}
      <h3>Reviews ({reviews.length})</h3>
      <ReviewList reviews={reviews} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default ItemDetail;