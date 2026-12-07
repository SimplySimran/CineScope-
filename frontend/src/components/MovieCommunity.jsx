import { Check, Eye, EyeOff, Send, Star } from 'lucide-react'
import { useState } from 'react'
import RecentReviews from './RecentReviews.jsx'
import StarRating from './StarRating.jsx'
import useMovieData from '../context/useMovieData.js'

function MovieCommunity({ movie }) {
  const {
    data,
    getMovieRatingSummary,
    getReviewerRating,
    getReviewerReview,
    storageError,
    updateReviewerName,
    submitRating,
    submitReview,
    toggleWatched,
  } = useMovieData()
  const [ratingDraft, setRatingDraft] = useState(null)
  const [reviewDraft, setReviewDraft] = useState(null)
  const [message, setMessage] = useState('')
  const [messageIsError, setMessageIsError] = useState(false)

  const reviewerName = data.reviewerName
  const reviewerKey = reviewerName.trim().toLocaleLowerCase()
  const storedRating = getReviewerRating(movie.id)
  const savedReview = getReviewerReview(movie.id)
  const selectedRating = ratingDraft?.reviewerKey === reviewerKey
    ? ratingDraft.value
    : storedRating ?? 0
  const reviewText = reviewDraft?.reviewerKey === reviewerKey
    ? reviewDraft.value
    : savedReview?.text ?? ''
  const summary = getMovieRatingSummary(movie.id)
  const watched = data.watchedMovieIds.includes(movie.id)

  function handleRatingSubmit(event) {
    event.preventDefault()
    const result = submitRating(movie.id, selectedRating)
    setMessage(result.message)
    setMessageIsError(!result.ok)
  }

  function handleReviewSubmit(event) {
    event.preventDefault()
    const result = submitReview(movie.id, reviewText)
    setMessage(result.message)
    setMessageIsError(!result.ok)
  }

  function handleWatchedToggle() {
    const result = toggleWatched(movie.id)
    setMessage(result.saved
      ? result.watched ? 'Marked as watched.' : 'Removed from watched movies.'
      : 'Watched status could not be saved to this browser.')
    setMessageIsError(!result.saved)
  }

  return (
    <section className="movie-community section-block" aria-labelledby="community-title">
      <div className="community-heading">
        <div>
          <div className="section-kicker">Your take matters</div>
          <h2 className="section-title" id="community-title">Join the conversation</h2>
        </div>
        <div className="community-average" aria-label={summary.count
          ? `Average rating ${summary.average} out of 5 from ${summary.count} ratings`
          : 'No ratings yet'}
        >
          <Star aria-hidden="true" fill={summary.count ? 'currentColor' : 'none'} />
          <strong>{summary.count ? `${summary.average} / 5` : '— / 5'}</strong>
          <span>{summary.count} {summary.count === 1 ? 'rating' : 'ratings'}</span>
        </div>
      </div>

      <div className="community-grid">
        <div className="community-column">
          <label className="community-label" htmlFor="reviewer-name">Display name</label>
          <input
            autoComplete="nickname"
            className="community-input"
            id="reviewer-name"
            maxLength={40}
            onChange={(event) => updateReviewerName(event.target.value)}
            placeholder="How should we show your name?"
            value={reviewerName}
          />

          <form className="community-form rating-form" onSubmit={handleRatingSubmit}>
            <div>
              <h3>Your rating</h3>
              <p>One rating per display name and film. You can update it anytime.</p>
            </div>
            <StarRating
              label={`Your rating for ${movie.title}`}
              onChange={(value) => setRatingDraft({ reviewerKey, value })}
              value={selectedRating}
            />
            <button className="button-primary community-submit" type="submit">
              <Star aria-hidden="true" /> {storedRating ? 'Update rating' : 'Save rating'}
            </button>
          </form>

          <div className="watched-control">
            <div>
              <h3>{watched ? 'You’ve watched this film' : 'Seen this one?'}</h3>
              <p>{watched ? 'This title is saved in your watched list on this browser.' : 'Keep track of films you’ve seen.'}</p>
            </div>
            <button
              aria-pressed={watched}
              className={`button-secondary watched-button${watched ? ' is-watched' : ''}`}
              onClick={handleWatchedToggle}
              type="button"
            >
              {watched ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              {watched ? 'Mark as unwatched' : 'Mark as watched'}
            </button>
            {watched && <span className="watched-indicator"><Check aria-hidden="true" /> Watched</span>}
          </div>
        </div>

        <form className="community-form review-form" onSubmit={handleReviewSubmit}>
          <div>
            <h3>{savedReview ? 'Update your review' : 'Write a short review'}</h3>
            <p>
              {storedRating
                ? `Your review will include your ${storedRating}-star rating.`
                : 'Save a star rating before submitting your review.'}
            </p>
          </div>
          <textarea
            aria-label={`Review ${movie.title}`}
            className="community-textarea"
            maxLength={500}
            onChange={(event) => setReviewDraft({ reviewerKey, value: event.target.value })}
            placeholder="What stayed with you after the credits?"
            value={reviewText}
          />
          <div className="review-form-footer">
            <span>{reviewText.trim().length}/500</span>
            <button className="button-primary community-submit" type="submit">
              <Send aria-hidden="true" /> {savedReview ? 'Update review' : 'Submit review'}
            </button>
          </div>
        </form>
      </div>

      {(message || storageError) && (
        <p className={`community-message${messageIsError || storageError ? ' is-error' : ''}`} role={storageError ? 'alert' : 'status'}>
          {storageError || message}
        </p>
      )}

      <RecentReviews movieId={movie.id} limit={5} title={`Reviews for ${movie.title}`} />
    </section>
  )
}

export default MovieCommunity
