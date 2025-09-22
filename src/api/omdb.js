// src/api/omdb.js
const API_URL = 'http://www.omdbapi.com';
const API_KEY = process.env.REACT_APP_OMDB_KEY;

export async function searchMovies(query, page = 1) {
  if (!query) return { Search: [], totalResults: 0, Response: 'False', Error: 'Empty query' };
  const url = `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie&page=${page}`;
  const res = await fetch(url);
  return res.json();
}

export async function getMovieById(imdbID) {
  const url = `${API_URL}?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`;
  const res = await fetch(url);
  return res.json();
}
