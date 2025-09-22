// src/pages/SearchPage.js
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { searchMovies } from '../api/omdb';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const initialPage = Number(searchParams.get('page') ?? 1);

  const [query, setQuery] = useState(initialQ);
  const [page, setPage] = useState(initialPage);
  const [data, setData] = useState({ Search: [], totalResults: 0, Response: 'True' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!initialQ) return;
    runSearch(initialQ, initialPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function runSearch(q, p = 1) {
    setLoading(true);
    setError('');
    setSearchParams({ q, page: String(p) });
    try {
      const res = await searchMovies(q, p);
      if (res.Response === 'False') {
        setError(res.Error || 'No results');
        setData({ Search: [], totalResults: 0, Response: 'False' });
      } else {
        setData(res);
      }
    } catch (e) {
      setError('Failed to fetch');
    } finally {
      setLoading(false);
    }
  }

  const total = Number(data.totalResults || 0);
  const totalPages = Math.max(1, Math.ceil(total / 10));

  const NF_RED = '#E50914';

  const styles = {
    page: {
      maxWidth: 1200,
     
      padding: 80,
      minHeight: '100vh',
      color: '#e5e5e5',
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
      background: 'radial-gradient(1200px 600px at 20% -10%, #2a2a2a 0%, #141414 40%, #0b0b0b 100%)'
    },
    title: {
      margin: '0 0 16px 0',
      fontSize: 'clamp(28px, 4vw, 40px)',
      fontWeight: 800,
      letterSpacing: 0.2
    },
    form: {
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 10,
      marginBottom: 16,
      maxWidth: 1000,
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    input: {
      padding: '14px 16px',
      borderRadius: 8,
      border: '1px solid #2a2a2a',
      background: '#0f0f0f',
      color: '#e5e5e5',
      outline: 'none'
    },
    button: {
      padding: '12px 18px',
      borderRadius: 8,
      border: '1px solid #b1060f',
      background: `linear-gradient(180deg, #ff1b2e 0%, ${NF_RED} 60%, #b1060f 100%)`,
      color: '#fff',
      cursor: 'pointer',
      fontWeight: 700,
      boxShadow: '0 8px 20px rgba(229,9,20,.25)'
    },
    grid: {
      display: 'grid',
      gap: 16,
      gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
      marginTop: 16,
      transition: 'opacity 0.2s ease-in-out'
    },
    card: {
      display: 'block',
      textDecoration: 'none',
      color: 'inherit',
      background: '#141414',
      border: '1px solid #2a2a2a',
      borderRadius: 10,
      overflow: 'hidden',
      boxShadow: '0 6px 20px rgba(0,0,0,.25)'
    },
    poster: {
      aspectRatio: '2 / 3',
      background: '#1a1a1a'
    },
    posterImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    },
    cardBody: {
      padding: 10 
      
    },
    cardTitle: {
      fontWeight: 800,
      lineHeight: 1.2,
      fontSize: 15,
      marginBottom: 4
    },
    cardMeta: {
      opacity: 0.75,
      fontSize: 13
    },
    pagination: {
      display: 'flex',
      gap: 8,
      marginTop: 16,
      alignItems: 'center',
      justifyContent: 'center'
    },
    pageBtn: {
      padding: '8px 12px',
      borderRadius: 8,
      border: '1px solid #2a2a2a',
      background: '#0f0f0f',
      color: '#e5e5e5',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Movie Search</h1>

      <form
        onSubmit={(e) => { e.preventDefault(); runSearch(query, 1); }}
        style={styles.form}
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies by title…"
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Search</button>
      </form>

      {loading && <p>Loading…</p>}
      {error && <p role="alert">{error}</p>}

      <div
        style={{
          ...styles.grid,
          opacity: loading ? 0.5 : 1,
          pointerEvents: loading ? 'none' : 'auto'
        }}
      >
        {(data.Search || []).map((m) => (
          <Link
            key={m.imdbID}
            to={`/movie/${m.imdbID}`}
            style={styles.card}
          >
            <div style={styles.poster}>
              {m.Poster && m.Poster !== 'N/A' ? (
                <img
                  src={m.Poster}
                  alt={m.Title}
                  style={styles.posterImg}
                  loading="lazy"
                />
              ) : null}
            </div>
            <div style={styles.cardBody}>
              <div style={styles.cardTitle}>{m.Title}</div>
              <div style={styles.cardMeta}>{m.Year}</div>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div style={styles.pagination}>
          <button
            style={styles.pageBtn}
            disabled={page <= 1}
            onClick={() => { setPage(page - 1); runSearch(query, page - 1); }}
          >
            Prev
          </button>
          <span>Page {page} / {totalPages}</span>
          <button
            style={styles.pageBtn}
            disabled={page >= totalPages}
            onClick={() => { setPage(page + 1); runSearch(query, page + 1); }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
