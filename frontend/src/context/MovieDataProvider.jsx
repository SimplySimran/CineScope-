import { useState } from 'react'
import { MovieDataContext } from './movieDataContext.js'

const STORAGE_KEY = 'cinescope-movie-reviewer-data-v1'

function emptyData() {
  return {
    reviewerName: '',
    ratings: [],
    reviews: [],
    watchedMovieIds: [],
  }
}

function normalizeName(name) {
  return name.trim().toLocaleLowerCase()
}

function getReviewerKey(movieId, reviewerName) {
  return JSON.stringify([movieId, normalizeName(reviewerName)])
}

function readStoredData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return { data: emptyData(), error: '' }

    const parsed = JSON.parse(stored)
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !Array.isArray(parsed.ratings) ||
      !Array.isArray(parsed.reviews) ||
      !Array.isArray(parsed.watchedMovieIds)
    ) {
      throw new Error('Saved CineScope data has an invalid format.')
    }

    const ratingsByReviewer = new Map()
    parsed.ratings.forEach((rating) => {
      if (
        typeof rating?.movieId === 'string' &&
        typeof rating.reviewerName === 'string' &&
        Number.isInteger(rating.rating) &&
        rating.rating >= 1 &&
        rating.rating <= 5
      ) {
        ratingsByReviewer.set(
          getReviewerKey(rating.movieId, rating.reviewerName),
          {
            ...rating,
            reviewerName: rating.reviewerName.trim(),
            updatedAt: typeof rating.updatedAt === 'string' ? rating.updatedAt : new Date(0).toISOString(),
          },
        )
      }
    })

    const reviewsByReviewer = new Map()
    parsed.reviews.forEach((review) => {
      if (
        typeof review?.id === 'string' &&
        typeof review.movieId === 'string' &&
        typeof review.reviewerName === 'string' &&
        typeof review.text === 'string' &&
        Number.isInteger(review.rating) &&
        review.rating >= 1 &&
        review.rating <= 5
      ) {
        reviewsByReviewer.set(
          getReviewerKey(review.movieId, review.reviewerName),
          {
            ...review,
            reviewerName: review.reviewerName.trim(),
            text: review.text.trim().slice(0, 500),
            createdAt: typeof review.createdAt === 'string' ? review.createdAt : new Date(0).toISOString(),
            updatedAt: typeof review.updatedAt === 'string' ? review.updatedAt : new Date(0).toISOString(),
          },
        )
      }
    })

    return {
      data: {
        reviewerName: typeof parsed.reviewerName === 'string' ? parsed.reviewerName.slice(0, 40) : '',
        ratings: [...ratingsByReviewer.values()],
        reviews: [...reviewsByReviewer.values()],
        watchedMovieIds: [...new Set(parsed.watchedMovieIds.filter((id) => typeof id === 'string'))],
      },
      error: '',
    }
  } catch {
    return {
      data: emptyData(),
      error: 'CineScope could not read saved movie data. New changes will be saved when you make an update.',
    }
  }
}

function MovieDataProvider({ children }) {
  const [initialData] = useState(readStoredData)
  const [data, setData] = useState(initialData.data)
  const [storageError, setStorageError] = useState(initialData.error)

  function persist(nextData) {
    setData(nextData)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData))
      setStorageError('')
      return true
    } catch {
      setStorageError('CineScope could not save changes in this browser. They may be lost when you refresh.')
      return false
    }
  }

  function updateReviewerName(reviewerName) {
    persist({ ...data, reviewerName: reviewerName.slice(0, 40) })
  }

  function getMovieRatingSummary(movieId) {
    const ratings = data.ratings.filter((item) => item.movieId === movieId)
    const total = ratings.reduce((sum, item) => sum + item.rating, 0)
    return {
      average: ratings.length ? Number((total / ratings.length).toFixed(1)) : null,
      count: ratings.length,
    }
  }

  function getReviewerRating(movieId) {
    const reviewerName = data.reviewerName.trim()
    if (!reviewerName) return null
    return data.ratings.find(
      (item) => getReviewerKey(item.movieId, item.reviewerName) === getReviewerKey(movieId, reviewerName),
    )?.rating ?? null
  }

  function getReviewerReview(movieId) {
    const reviewerName = data.reviewerName.trim()
    if (!reviewerName) return null
    return data.reviews.find(
      (item) => getReviewerKey(item.movieId, item.reviewerName) === getReviewerKey(movieId, reviewerName),
    ) ?? null
  }

  function getRecentReviews({ movieId, limit } = {}) {
    return data.reviews
      .filter((review) => !movieId || review.movieId === movieId)
      .sort((left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime())
      .slice(0, limit ?? data.reviews.length)
  }

  function submitRating(movieId, ratingValue) {
    const reviewerName = data.reviewerName.trim()
    if (!reviewerName) return { ok: false, message: 'Enter a display name before saving a rating.' }
    if (!Number.isInteger(ratingValue) || ratingValue < 1 || ratingValue > 5) {
      return { ok: false, message: 'Choose a rating from 1 to 5 stars.' }
    }

    const key = getReviewerKey(movieId, reviewerName)
    const existing = data.ratings.find(
      (item) => getReviewerKey(item.movieId, item.reviewerName) === key,
    )
    const timestamp = new Date().toISOString()
    const updatedRating = {
      movieId,
      reviewerName,
      rating: ratingValue,
      createdAt: existing?.createdAt ?? timestamp,
      updatedAt: timestamp,
    }
    const nextData = {
      ...data,
      ratings: [
        ...data.ratings.filter((item) => getReviewerKey(item.movieId, item.reviewerName) !== key),
        updatedRating,
      ],
      reviews: data.reviews.map((review) =>
        getReviewerKey(review.movieId, review.reviewerName) === key
          ? { ...review, rating: ratingValue }
          : review,
      ),
    }
    const saved = persist(nextData)
    return {
      ok: saved,
      updated: Boolean(existing),
      message: saved
        ? existing ? 'Your rating was updated.' : 'Your rating was saved.'
        : 'Your rating could not be saved to this browser.',
    }
  }

  function submitReview(movieId, text) {
    const reviewerName = data.reviewerName.trim()
    if (!reviewerName) return { ok: false, message: 'Enter a display name before submitting a review.' }

    const normalizedText = text.trim()
    if (!normalizedText) return { ok: false, message: 'Write a short review before submitting.' }
    if (normalizedText.length > 500) return { ok: false, message: 'Reviews must be 500 characters or fewer.' }

    const key = getReviewerKey(movieId, reviewerName)
    const rating = data.ratings.find(
      (item) => getReviewerKey(item.movieId, item.reviewerName) === key,
    )
    if (!rating) return { ok: false, message: 'Save your 1–5 star rating before submitting a review.' }

    const existing = data.reviews.find(
      (item) => getReviewerKey(item.movieId, item.reviewerName) === key,
    )
    const timestamp = new Date().toISOString()
    const review = {
      id: existing?.id ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      movieId,
      reviewerName,
      rating: rating.rating,
      text: normalizedText,
      createdAt: existing?.createdAt ?? timestamp,
      updatedAt: timestamp,
    }
    const nextData = {
      ...data,
      reviews: [
        ...data.reviews.filter((item) => getReviewerKey(item.movieId, item.reviewerName) !== key),
        review,
      ],
    }
    const saved = persist(nextData)
    return {
      ok: saved,
      updated: Boolean(existing),
      message: saved
        ? existing ? 'Your review was updated.' : 'Your review was submitted.'
        : 'Your review could not be saved to this browser.',
    }
  }

  function toggleWatched(movieId) {
    const wasWatched = data.watchedMovieIds.includes(movieId)
    const nextData = {
      ...data,
      watchedMovieIds: wasWatched
        ? data.watchedMovieIds.filter((id) => id !== movieId)
        : [...data.watchedMovieIds, movieId],
    }
    const saved = persist(nextData)
    return { watched: !wasWatched, saved }
  }

  const value = {
    data,
    storageError,
    updateReviewerName,
    getMovieRatingSummary,
    getReviewerRating,
    getReviewerReview,
    getRecentReviews,
    submitRating,
    submitReview,
    toggleWatched,
  }

  return <MovieDataContext.Provider value={value}>{children}</MovieDataContext.Provider>
}

export default MovieDataProvider
