import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { movies } from '../data/movies.js'
import useMovieData from '../context/useMovieData.js'

const movieTitles = new Map(movies.map((movie) => [movie.id, movie.title]))

function formatReviewDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date)
}

function RecentReviews({ movieId, limit = 4, title = 'Recent reviews' }) {
  const { getRecentReviews } = useMovieData()
  const reviews = getRecentReviews({ movieId, limit })

  return (
    <section className="recent-reviews" aria-labelledby={`recent-reviews-${movieId || 'all'}`}>
      <div className="section-header">
        <div>
          <div className="section-kicker">From the community</div>
          <h2 className="section-title" id={`recent-reviews-${movieId || 'all'}`}>{title}</h2>
        </div>
        {!movieId && (
          <Link className="section-link" to="/discover">
            Explore films
          </Link>
        )}
      </div>
      {reviews.length ? (
        <div className="review-list">
          {reviews.map((review) => {
            const name = review.reviewerName || 'Movie fan'
            const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
            return (
              <article className="review-card" key={review.id}>
                <div className="review-card-header">
                  <div className="reviewer">
                    <span className="reviewer-avatar" aria-hidden="true">{initials}</span>
                    <span className="reviewer-details">
                      <strong>{name}</strong>
                      <time dateTime={review.updatedAt}>{formatReviewDate(review.updatedAt)}</time>
                    </span>
                  </div>
                  <span className="review-rating">
                    <Star aria-hidden="true" fill="currentColor" />
                    {review.rating}/5
                  </span>
                </div>
                <Link className="review-movie-title" to={`/movie/${review.movieId}`}>
                  {movieTitles.get(review.movieId) || 'Movie'}
                </Link>
                <p>{review.text}</p>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="review-empty">
          <p>No reviews yet. Be the first to share what you thought.</p>
        </div>
      )}
    </section>
  )
}

export default RecentReviews
