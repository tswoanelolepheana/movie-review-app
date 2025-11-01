// src/pages/BrowseItems.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchMovies } from '../services/tmdbService';
import ItemCard from '../components/ItemCard';

const BrowseItems = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const data = await searchMovies(query);
    setMovies(data.results || []);
    setLoading(false);
  };

  return (
    <div className="container mt-4">
      <h2>Browse Movies</h2>
      <form onSubmit={handleSearch} className="mb-4">
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Search for a movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn btn-outline-primary" type="submit">
            Search
          </button>
        </div>
      </form>
      {loading && <p>Loading...</p>}
      <div className="row">
        {movies.map(movie => (
          <ItemCard key={movie.id} item={movie} type="movie" />
        ))}
      </div>
    </div>
  );
};

export default BrowseItems;