import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Sparkles, Star } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import MovieCard from '../components/MovieCard.jsx'
import RecentReviews from '../components/RecentReviews.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { genres, movies } from '../data/movies.js'
import useMovieData from '../context/useMovieData.js'

function HomePage() {
  const carouselRef = useRef(null)
  const navigate = useNavigate()
  const { getMovieRatingSummary } = useMovieData()
  const featuredRating = getMovieRatingSummary(movies[0].id)

  function scrollCarousel(direction) {
    carouselRef.current?.scrollBy({ left: direction * 360, behavior: 'smooth' })
  }

  return (
    <main className="page-shell">
      <motion.section
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55 }}
        aria-labelledby="featured-title"
      >
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> Editor&apos;s spotlight <span>·</span> New release</div>
          <h1 id="featured-title">Beyond the<br /><span>known.</span></h1>
          <div className="hero-meta">
            <span className="rating">
              <Star aria-hidden="true" /> {featuredRating.count ? `${featuredRating.average} / 5` : '— / 5'}
            </span>
            <span>{featuredRating.count} {featuredRating.count === 1 ? 'rating' : 'ratings'}</span>
            <span className="meta-separator" />
            <span>2024</span>
            <span className="meta-separator" />
            <span>Sci-Fi / Adventure</span>
            <span className="meta-separator" />
            <span>2h 46m</span>
          </div>
          <p className="hero-description">
            On the desert planet Arrakis, a mythic journey begins. Discover the film everyone will be talking about.
          </p>
          <div className="hero-actions">
            <Link className="button-primary" to="/movie/dune-part-two">
              <Play fill="currentColor" aria-hidden="true" /> Explore film
            </Link>
            <Link className="button-secondary" to="/discover">
              <Sparkles aria-hidden="true" /> Find something new
            </Link>
          </div>
        </div>
        <div className="hero-index"><strong>01</strong><span className="hero-index-line" /> 05</div>
      </motion.section>

      <section className="section-block" aria-labelledby="trending-title">
        <SectionHeader
          title="On everyone’s list"
          headingId="trending-title"
          kicker="The shortlist"
          description="The stories finding their way into every conversation."
          to="/discover"
          onPrevious={() => scrollCarousel(-1)}
          onNext={() => scrollCarousel(1)}
        />
        <div className="movie-carousel" ref={carouselRef}>
          {movies.map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index} />
          ))}
        </div>
      </section>

      <section className="section-block" id="genres" aria-labelledby="genres-title">
        <SectionHeader
          title="Pick a feeling"
          headingId="genres-title"
          kicker="Browse by genre"
          description="Start with a mood. We’ll find the film."
          to="/discover"
          linkLabel="All genres"
        />
        <div className="genre-list">
          {genres.map((genre) => (
            <button
              className="genre-card"
              key={genre.name}
              onClick={() => navigate(`/discover?genre=${encodeURIComponent(genre.name)}`)}
              style={{ '--genre-image': `url("${genre.image}")` }}
              type="button"
            >
              <span>{genre.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="popular-title">
        <SectionHeader
          title="Worth your evening"
          headingId="popular-title"
          kicker="Popular right now"
          description="A few more films you’ll be glad you found."
          to="/discover"
        />
        <div className="movie-grid">
          {movies.slice(5, 10).map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index} />
          ))}
        </div>
      </section>

      <RecentReviews limit={4} title="New from movie lovers" />

      <motion.section
        className="section-block curator-panel"
        initial={{ opacity: 0, y: 14 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="curator-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> Your next favorite is out there</div>
          <h2>Not sure what to watch?</h2>
          <p>Explore a handpicked collection of films, made for whatever kind of night you’re having.</p>
        </div>
        <Link className="button-primary curator-cta" to="/discover">
          Find your film <ArrowRight aria-hidden="true" />
        </Link>
      </motion.section>
    </main>
  )
}

export default HomePage
