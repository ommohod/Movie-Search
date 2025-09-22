// src/pages/MovieDetails.js
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMovieById } from '../api/omdb';

export default function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const res = await getMovieById(imdbID);
        if (!ignore) {
          if (res.Response === 'False') setErr(res.Error || 'Not found');
          else setMovie(res);
        }
      } catch {
        if (!ignore) setErr('Failed to fetch');
      }
    })();
    return () => { ignore = true; };
  }, [imdbID]);

  const styles = {
    page: {
      padding: 24,
      minHeight: '100vh',
      color: '#e5e5e5',
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
      background: 'radial-gradient(1200px 600px at 20% -10%, #2a2a2a 0%, #141414 40%, #0b0b0b 100%)'
    },
    backLink: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      textDecoration: 'none',
      color: '#e5e5e5',
      background: '#0f0f0f',
      border: '1px solid #2a2a2a',
      borderRadius: 10,
      padding: '8px 10px',
      boxShadow: '0 10px 22px rgba(0,0,0,.35)'
    },
    panel: {
      marginTop: 16,
      background: 'rgba(20,20,20,.68)',
      border: '1px solid #2a2a2a',
      borderRadius: 14,
      padding: 16,
      boxShadow: '0 12px 32px rgba(0,0,0,.45)',
      backdropFilter: 'blur(6px)'
    },
    layout: {
      display: 'grid',
      gridTemplateColumns: 'minmax(200px, 260px) 1fr',
      gap: 20,
      marginTop: 4
    },
    posterFrame: {
      background: '#1a1a1a',
      aspectRatio: '2 / 3',
      border: '1px solid #2a2a2a',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 10px 24px rgba(0,0,0,.4)'
    },
    posterImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    },
    title: {
      margin: '0 0 6px',
      fontSize: 28,
      lineHeight: 1.2,
      fontWeight: 800
    },
    subline: {
      margin: 0,
      opacity: 0.85
    },
    plot: {
      marginTop: 12,
      lineHeight: 1.6,
      color: '#d0d0d0'
    },
    section: {
      marginTop: 12
    },
    pillsWrap: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 8
    },
    pill: {
      padding: '4px 8px',
      borderRadius: 999,
      background: '#1f1f1f',
      border: '1px solid #333',
      fontSize: 12,
      color: '#c9c9c9'
    },
    list: {
      margin: '6px 0 0 18px'
    },
    imdb: {
      marginTop: 8,
      fontWeight: 700
    }
  };

  if (err) {
    return (
      <div style={styles.page}>
        <Link to="/" style={styles.backLink}>← Back</Link>
        <p style={{ marginTop: 12 }}>{err}</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div style={styles.page}>
        <Link to="/" style={styles.backLink}>← Back</Link>
        <p style={{ marginTop: 12 }}>Loading…</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <Link to="/" style={styles.backLink}>← Back to search</Link>

      <div style={styles.panel}>
        <div style={styles.layout}>
          <div style={styles.posterFrame}>
            {movie.Poster && movie.Poster !== 'N/A' ? (
              <img src={movie.Poster} alt={movie.Title} style={styles.posterImg} />
            ) : null}
          </div>

          <div>
            <h1 style={styles.title}>{movie.Title} ({movie.Year})</h1>
            <p style={styles.subline}>{movie.Rated} • {movie.Runtime} • {movie.Genre}</p>

            <div style={styles.pillsWrap}>
              {movie.Released && <span style={styles.pill}>Released: {movie.Released}</span>}
              {movie.Language && <span style={styles.pill}>{movie.Language}</span>}
              {movie.Country && <span style={styles.pill}>{movie.Country}</span>}
            </div>

            <p style={styles.plot}>{movie.Plot}</p>

            <div style={styles.section}><strong>Director:</strong> {movie.Director}</div>
            <div style={styles.section}><strong>Writer:</strong> {movie.Writer}</div>
            <div style={styles.section}><strong>Actors:</strong> {movie.Actors}</div>

            {movie.Ratings?.length ? (
              <div style={styles.section}>
                <strong>Ratings:</strong>
                <ul style={styles.list}>
                  {movie.Ratings.map((r) => (
                    <li key={r.Source}>{r.Source}: {r.Value}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div style={styles.imdb}><strong>IMDB:</strong> {movie.imdbRating} ({movie.imdbVotes} votes)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
