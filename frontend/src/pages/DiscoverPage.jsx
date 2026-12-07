import { useMemo } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard.jsx'
import { genreFilters, movies } from '../data/movies.js'

function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedGenre = searchParams.get('genre') || 'All'
  const query = searchParams.get('q') || ''

  const filteredMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return movies.filter((movie) => {
      const matchesGenre = selectedGenre === 'All' || movie.genres.includes(selectedGenre)
      const matchesQuery =
        !normalizedQuery ||
        [movie.title, movie.director, movie.year, ...movie.genres]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)
      return matchesGenre && matchesQuery
    })
  }, [query, selectedGenre])

  function chooseGenre(genre) {
    const params = new URLSearchParams(searchParams)
    if (genre === 'All') params.delete('genre')
    else params.set('genre', genre)
    setSearchParams(params)
  }

  function updateQuery(value) {
    const params = new URLSearchParams(searchParams)
    if (value.trim()) params.set('q', value)
    else params.delete('q')
    setSearchParams(params, { replace: true })
  }

  return (
    <main className="page-shell">
      <section className="genre-page-header">
        <div>
          <div className="section-kicker">Made for your watchlist</div>
          <h1>Find your next film.</h1>
          <p>Good stories, across every genre and point of view.</p>
        </div>
        <label className="discover-search">
          <Search aria-hidden="true" />
          <input
            aria-label="Search titles, genres, and directors"
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Titles, genres, directors..."
            type="search"
            value={query}
          />
        </label>
      </section>
      <div className="filter-row" aria-label="Filter by genre">
        {genreFilters.map((genre) => (
          <button
            aria-pressed={selectedGenre === genre}
            className={`filter-chip${selectedGenre === genre ? ' selected' : ''}`}
            key={genre}
            onClick={() => chooseGenre(genre)}
            type="button"
          >
            {genre}
          </button>
        ))}
      </div>
      <section className="movie-grid" aria-label="Movies">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie, index) => <MovieCard key={movie.id} movie={movie} index={index} />)
        ) : (
          <div className="empty-state">
            No films match that search. Try another title or choose a different genre.
          </div>
        )}
      </section>
    </main>
  )
}

export default DiscoverPage
