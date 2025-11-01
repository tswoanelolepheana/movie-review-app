import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { auth } from './services/firebase';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home';
import BrowseItems from './pages/BrowseItems';
import ItemDetail from './pages/ItemDetail';
import AddReview from './pages/AddReview';
import MyReviews from './pages/MyReviews';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary"></div>
    </div>
  );

  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">?? ReviewHub</Link>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/browse">Browse</Link>
            {user && <Link className="nav-link" to="/my-reviews">My Reviews</Link>}
            <button
              className="btn btn-outline-light ms-2"
              onClick={() => auth.signOut()}
            >
              {user ? 'Logout' : 'Login'}
            </button>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<BrowseItems />} />
          <Route path="/item/:id" element={<ItemDetail />} />
          <Route path="/review/new/:id" element={user ? <AddReview /> : <Navigate to="/" replace />} />
          <Route path="/my-reviews" element={user ? <MyReviews /> : <Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
