// pages/Home.jsx
import { useState } from 'react';
import { useLoaderData, useNavigation } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { getPopularMovies, searchMovies } from '../services/api';
import '../css/Home.css';

// RR7 loader for Home page
export const homeLoader = async () => {
  const movies = await getPopularMovies();
  return { movies };
};

function Home() {
  const { movies: initialMovies } = useLoaderData();
  const [movies, setMovies] = useState(initialMovies);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState(null);

  const navigation = useNavigation();
  const loading = navigation.state === 'loading';

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to search movies...');
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies ..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
