// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { signOut } from 'firebase/auth';

const Navbar = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🎬 ReviewHub</Link>
        <div className="navbar-nav ms-auto">
          <Link className="nav-link" to="/browse">Browse Movies</Link>
          {user && <Link className="nav-link" to="/my-reviews">My Reviews</Link>}
          {user ? (
            <button className="btn btn-outline-light ms-2" onClick={handleLogout}>
              Logout ({user.email?.split('@')[0]})
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-light ms-2">Login</Link>
              <Link to="/register" className="btn btn-light ms-2">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
