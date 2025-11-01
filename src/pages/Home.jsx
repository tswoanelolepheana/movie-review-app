import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="text-center mt-5">
      <h1 className="display-4">🎬 Movie & Restaurant Review Platform</h1>
      <p className="lead text-muted">
        Share your thoughts and explore reviews from others.
      </p>

      {user ? (
        <p className="text-success fw-bold">
          Welcome back, {user.email.split('@')[0]}!
        </p>
      ) : (
        <p className="text-muted">
          You are not logged in. <Link to="/login">Sign in</Link> to start writing reviews.
        </p>
      )}

      <div className="mt-4">
        <Link to="/browse" className="btn btn-primary btn-lg me-3">
          Browse Movies
        </Link>
        {user && (
          <Link to="/my-reviews" className="btn btn-outline-secondary btn-lg">
            My Reviews
          </Link>
        )}
      </div>

      <div className="mt-5 text-muted">
        <p>✅ Create, read, update, and delete your own reviews.</p>
        <p>✅ View reviews from other users in each movie’s details.</p>
        <p>✅ Powered by TMDb & Firebase.</p>
      </div>
    </div>
  );
};

export default Home;
