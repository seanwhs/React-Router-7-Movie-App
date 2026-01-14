// App.jsx
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import { MovieProvider } from './context/MovieContext';

import './css/App.css';

function App() {
  return (
    <MovieProvider>
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
    </MovieProvider>
  );
}

export default App;
