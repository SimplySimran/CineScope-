import { Star } from 'lucide-react'

function StarRating({ value, onChange, label = 'Choose a rating' }) {
  return (
    <div className="star-picker" role="group" aria-label={label}>
      {[1, 2, 3, 4, 5].map((rating) => (
        <button
          aria-label={`${rating} ${rating === 1 ? 'star' : 'stars'}`}
          aria-pressed={value === rating}
          className={`star-choice${rating <= value ? ' is-selected' : ''}`}
          key={rating}
          onClick={() => onChange(rating)}
          type="button"
        >
          <Star aria-hidden="true" fill={rating <= value ? 'currentColor' : 'none'} />
        </button>
      ))}
      <span className="star-picker-value">{value ? `${value}/5` : 'Choose stars'}</span>
    </div>
  )
}

export default StarRating
