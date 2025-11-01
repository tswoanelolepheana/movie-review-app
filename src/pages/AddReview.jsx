// src/pages/AddReview.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import { getMovieById } from '../services/tmdbService';
import ReviewForm from '../components/ReviewForm';
import { addReview, updateReview, getReviewsByItemId } from '../services/reviewService';

const AddReview = () => {
  const { id: movieId } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [initialReview, setInitialReview] = useState(null);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  // 🔐 Check Authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        alert('You must be logged in to add or edit a review.');
        navigate('/login', { state: { from: `/add-review/${movieId}` } });
      } else {
        setUser(currentUser);
      }
    });
    return () => unsubscribe();
  }, [navigate, movieId]);

  // 🎬 Fetch Movie
  useEffect(() => {
    if (!movieId) return;
    const fetchMovie = async () => {
      try {
        const data = await getMovieById(movieId);
        if (!data || data.success === false) {
          setError('Movie not found.');
          navigate('/browse');
          return;
        }
        setMovie(data);
      } catch (err) {
        setError('Failed to load movie.');
        navigate('/browse');
      }
    };
    fetchMovie();
  }, [movieId, navigate]);

  // 📝 Fetch Existing Review (if editing)
  useEffect(() => {
    if (!user || !movieId) return;
    const unsub = getReviewsByItemId(movieId, (reviews) => {
      const userReview = reviews.find((r) => r.userId === user.uid);
      if (userReview) setInitialReview(userReview);
    });
    return () => unsub();
  }, [movieId, user]);

  // 💾 Handle Review Submission
  const handleReviewSubmit = async (reviewData) => {
    try {
      if (initialReview) {
        await updateReview(initialReview.id, reviewData);
      } else {
        await addReview({
          ...reviewData,
          itemId: String(movieId),
          itemType: 'movie',
          userId: user.uid,
          userEmail: user.email,
        });
      }
      navigate(`/item/${movieId}`);
    } catch (err) {
      setError(err.message || 'Failed to save review.');
    }
  };

  if (!user) return <div className="container mt-5">Checking login...</div>;
  if (error) return <div className="alert alert-danger container mt-4">{error}</div>;
  if (!movie) return <div className="container mt-5">Loading movie...</div>;

  return (
    <div className="container mt-4">
      <h2>
        {initialReview ? 'Edit Review' : 'Write Review'} for{' '}
        <span className="text-primary">{movie.title}</span>
      </h2>

      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
            : 'https://via.placeholder.com/200x300?text=No+Image'
        }
        className="img-thumbnail mb-3"
        alt={movie.title}
        style={{ height: '300px', objectFit: 'cover' }}
      />

      {error && <div className="alert alert-danger">{error}</div>}

      <ReviewForm onSubmit={handleReviewSubmit} initialData={initialReview} />

      <button className="btn btn-secondary mt-3" onClick={() => navigate(`/item/${movieId}`)}>
        Cancel
      </button>
    </div>
  );
};

export default AddReview;
