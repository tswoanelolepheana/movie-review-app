// src/components/ItemCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ItemCard = ({ item, type = 'movie' }) => {
  if (!item) return (
    <div className="col-md-4 mb-4">
      <div className="card"><div className="card-body">Invalid item</div></div>
    </div>
  );

  const isMovie = type === 'movie';
  const title = isMovie ? item.title : item.name || 'Untitled';
  const releaseYear = isMovie && item.release_date ? item.release_date.split('-')[0] : null;
  const rating = isMovie ? item.vote_average : item.rating || 'N/A';
  const overview = isMovie ? item.overview : item.description || 'No description available.';
  const posterPath = isMovie && item.poster_path
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : null;
  const detailLink = isMovie ? `/item/${item.id}` : `/restaurant/${item.id}`;

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        {posterPath ? (
          <img src={posterPath} className="card-img-top" alt={title} style={{ height: '300px', objectFit: 'cover' }} />
        ) : (
          <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
            <span className="text-muted">No Image</span>
          </div>
        )}
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">
            {title} {releaseYear && <small className="text-muted">({releaseYear})</small>}
          </h5>
          <p className="card-text flex-grow-1" style={{ fontSize: '0.9rem' }}>
            {overview.length > 100 ? `${overview.substring(0, 100)}...` : overview}
          </p>
          <div className="mt-auto">
            <div className="d-flex justify-content-between align-items-center">
              <span className="badge bg-primary">{rating} {isMovie ? '/10' : '⭐'}</span>
              <Link to={detailLink} className="btn btn-sm btn-outline-primary">View Details</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;