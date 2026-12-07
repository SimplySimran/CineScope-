import { motion } from 'framer-motion'
import { Play, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import useMovieData from '../context/useMovieData.js'

function MovieCard({ movie, index = 0 }) {
  const { getMovieRatingSummary } = useMovieData()
  const summary = getMovieRatingSummary(movie.id)

  return (
    <motion.article
      className="movie-card"
      initial={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.2) }}
      viewport={{ once: true, amount: 0.12 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <Link to={`/movie/${movie.id}`} aria-label={`View ${movie.title}`}>
        <div className="poster-wrap">
          <img className="poster-image" src={movie.poster} alt={`${movie.title} poster`} loading="lazy" />
          <div className="poster-overlay" aria-hidden="true">
            <span className="poster-play">
              <Play fill="currentColor" />
            </span>
            <span className="poster-tag">{movie.genres[0]}</span>
          </div>
        </div>
        <div className="movie-card-info">
          <div className="movie-card-topline">
            <h3 className="movie-title">{movie.title}</h3>
            <span
              aria-label={summary.count
                ? `Average ${summary.average} out of 5 from ${summary.count} ratings`
                : 'No ratings yet'}
              className="movie-rating"
            >
              <Star aria-hidden="true" />
              {summary.count ? summary.average : '—'}
            </span>
          </div>
          <p className="movie-subtitle">{movie.year} <span aria-hidden="true">·</span> {movie.genres[0]}</p>
          <p className="movie-rating-count">
            {summary.count} {summary.count === 1 ? 'rating' : 'ratings'}
          </p>
        </div>
      </Link>
    </motion.article>
  )
}

export default MovieCard
