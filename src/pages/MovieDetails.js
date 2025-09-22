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

  // Hotstar-style palette
  const HOTSTAR_NAVY = '#01147C';   // navy
  const HOTSTAR_BLUE = '#0000FD';   // vivid blue
  const HOTSTAR_CYAN = '#06B2FF';   // cyan accent

  const styles = {
    page: {
      padding: 24,
      minHeight: '100vh',
      color: '#E8F1FF',
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
    
      background: `linear-gradient(120deg, #0B1023 0%, ${HOTSTAR_NAVY} 35%, #081F5C 70%, #031034 100%)`
    },
    backLink: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      textDecoration: 'none',
      color: '#EAF6FF',
      background: 'rgba(3, 18, 60, 0.7)',
      border: `1px solid ${HOTSTAR_CYAN}22`,
      borderRadius: 10,
      padding: '8px 10px',
      boxShadow: '0 10px 26px rgba(0,0,0,.35)'
    },
    panel: {
      marginTop: 16,
      background: 'linear-gradient(180deg, rgba(4,20,70,.85) 0%, rgba(4,14,46,.85) 100%)',
      border: `1px solid ${HOTSTAR_CYAN}26`,
      borderRadius: 16,
      padding: 18,
      boxShadow: '0 18px 40px rgba(0,0,0,.45)',
      backdropFilter: 'blur(6px)'
    },
    layout: {
      display: 'grid',
      gridTemplateColumns: 'minmax(220px, 280px) 1fr',
      gap: 22,
      marginTop: 4
    },
    posterFrame: {
      background: '#0C163E',
      aspectRatio: '2 / 3',
      border: `1px solid ${HOTSTAR_CYAN}22`,
      borderRadius: 14,
      overflow: 'hidden',
      boxShadow: `0 12px 28px rgba(0,0,0,.45), 0 0 0 1px ${HOTSTAR_BLUE}14 inset`
    },
    posterImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      filter: 'saturate(1.02) contrast(1.03)'
    },
    title: {
      margin: '0 0 6px',
      fontSize: 30,
      lineHeight: 1.2,
      fontWeight: 800,
      // subtle blue gradient text highlight
      backgroundImage: `linear-gradient(90deg, ${HOTSTAR_CYAN}, ${HOTSTAR_BLUE})`,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    subline: {
      margin: 0,
      color: '#BFD5FF'
    },
    pillsWrap: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 10
    },
    pill: {
      padding: '4px 10px',
      borderRadius: 999,
      background: 'rgba(5, 28, 90, 0.8)',
      border: `1px solid ${HOTSTAR_CYAN}33`,
      fontSize: 12,
      color: '#CFE7FF'
    },
    plot: {
      marginTop: 14,
      lineHeight: 1.65,
      color: '#DDE9FF'
    },
    section: { marginTop: 12 },
    list: { margin: '6px 0 0 18px' },
    imdb: { marginTop: 10, fontWeight: 700, color: '#B8D8FF' },
    accentBar: {
      height: 3,
      width: 64,
      background: `linear-gradient(90deg, ${HOTSTAR_CYAN}, ${HOTSTAR_BLUE})`,
      borderRadius: 999,
      margin: '10px 0 2px'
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
            <div style={styles.accentBar} />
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
