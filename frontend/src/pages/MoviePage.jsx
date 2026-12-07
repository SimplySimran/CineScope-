import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import MovieCommunity from '../components/MovieCommunity.jsx'
import { movies } from '../data/movies.js'
import useMovieData from '../context/useMovieData.js'

function MoviePage() {
  const { slug } = useParams()
  const movie = movies.find((item) => item.id === slug)
  const { getMovieRatingSummary } = useMovieData()

  if (!movie) {
    return (
      <main className="page-shell not-found">
        <h1>We couldn’t find that film.</h1>
        <p>It may have moved. There are plenty more stories to discover.</p>
        <Link className="button-primary" to="/discover">Browse films</Link>
      </main>
    )
  }

  const ratingSummary = getMovieRatingSummary(movie.id)

  return (
    <main className="page-shell">
      <section className="movie-detail" style={{ '--detail-backdrop': `url("${movie.backdrop}")` }}>
        <div className="detail-layout">
          <img className="detail-poster" src={movie.poster} alt={`${movie.title} poster`} />
          <div className="detail-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> CineScope selection</div>
            <h1>{movie.title}</h1>
            <div className="hero-meta">
              <span className="rating">
                <Star aria-hidden="true" /> {ratingSummary.count ? `${ratingSummary.average} / 5` : '— / 5'}
              </span>
              <span>{ratingSummary.count} {ratingSummary.count === 1 ? 'rating' : 'ratings'}</span>
              <span className="meta-separator" />
              <span>{movie.year}</span>
              <span className="meta-separator" />
              <span>{movie.runtime}</span>
              <span className="meta-separator" />
              <span>{movie.director}</span>
            </div>
            <div className="detail-tags">
              {movie.genres.map((genre) => <span key={genre}>{genre}</span>)}
            </div>
            <p>{movie.overview}</p>
            <div className="hero-actions">
              <Link className="button-primary" to={`/discover?genre=${encodeURIComponent(movie.genres[0])}`}>
                Discover similar films <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="button-secondary" to="/discover">
                <ArrowLeft aria-hidden="true" /> Back to discovery
              </Link>
            </div>
          </div>
        </div>
      </section>
      <MovieCommunity key={movie.id} movie={movie} />
    </main>
  )
}

export default MoviePage
