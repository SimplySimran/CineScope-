import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function SectionHeader({ title, headingId, kicker, description, to, onPrevious, onNext, linkLabel = 'Explore all' }) {
  return (
    <div className="section-header">
      <div>
        {kicker && <div className="section-kicker">{kicker}</div>}
        <h2 className="section-title" id={headingId}>{title}</h2>
        {description && <p className="section-caption">{description}</p>}
      </div>
      <div className="section-controls">
        {to && (
          <Link className="section-link" to={to}>
            {linkLabel}
            <ArrowRight aria-hidden="true" />
          </Link>
        )}
        {onPrevious && (
          <button className="carousel-arrow" aria-label="Previous movies" onClick={onPrevious} type="button">
            <ChevronLeft aria-hidden="true" />
          </button>
        )}
        {onNext && (
          <button className="carousel-arrow" aria-label="Next movies" onClick={onNext} type="button">
            <ChevronRight aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}

export default SectionHeader
