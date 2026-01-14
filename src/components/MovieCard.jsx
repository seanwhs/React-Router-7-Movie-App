// components/MovieCard.jsx
import '../css/MovieCard.css';
import { useMovieContext } from '../context/MovieContext';
import { useNavigate } from 'react-router-dom';

function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id);
  const navigate = useNavigate();

  const onFavoriteClick = (e) => {
    e.stopPropagation(); // prevent triggering card click
    if (favorite) removeFromFavorites(movie.id);
    else addToFavorites(movie);
  };

  const onCardClick = () => {
    navigate(`/movie/${movie.id}`); // absolute path ensures correct routing
  };

  return (
    <div className="movie-card" onClick={onCardClick} style={{ cursor: 'pointer' }}>
      <div className="movie-poster">
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />

        <button
          className={`favorite-btn ${favorite ? 'active' : ''}`}
          onClick={onFavoriteClick}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          ♥
        </button>

        <div className="movie-overlay"></div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split('-')[0]}</p>
      </div>
    </div>
  );
}

export default MovieCard;
