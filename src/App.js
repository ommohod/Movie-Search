// src/App.js
import { Routes, Route } from 'react-router-dom';
import SearchPageO from './pages/SearchPageO';
import MovieDetailsO from './pages/MovieDetailsO';
import SearchPage from './pages/SearchPage';
import MovieDetails from './pages/MovieDetails';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPageO />} />
      <Route path="/movie/:imdbID" element={<MovieDetailsO />} />
    </Routes>
  );
}
