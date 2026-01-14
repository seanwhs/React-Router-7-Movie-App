// pages/MovieDetail.jsx
import { useLoaderData } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import '../css/MovieDetail.css';

// Named export for loader
export const movieDetailLoader = async ({ params }) => {
  const movie = await getMovieDetails(params.id);
  return { movie };
};

function MovieDetail() {
  const { movie } = useLoaderData();

  return (
    <div className="movie-detail">
      <h2>{movie.title}</h2>
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
      <p><strong>Release Date:</strong> {movie.release_date}</p>
      <p><strong>Overview:</strong> {movie.overview}</p>
      <p><strong>Rating:</strong> {movie.vote_average}</p>
    </div>
  );
}

export default MovieDetail;
