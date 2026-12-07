import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import SiteHeader from './components/SiteHeader.jsx'
import AuthPage from './pages/AuthPage.jsx'
import DiscoverPage from './pages/DiscoverPage.jsx'
import HomePage from './pages/HomePage.jsx'
import MoviePage from './pages/MoviePage.jsx'
import MovieDataProvider from './context/MovieDataProvider.jsx'
import useMovieData from './context/useMovieData.js'
import './App.css'

function StorageNotice() {
  const { storageError } = useMovieData()

  if (!storageError) return null
  return <div className="storage-notice" role="alert">{storageError}</div>
}

function App() {
  return (
    <MovieDataProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteHeader />}>
            <Route index element={<HomePage />} />
            <Route path="discover" element={<DiscoverPage />} />
            <Route path="movie/:slug" element={<MoviePage />} />
          </Route>
          <Route path="login" element={<AuthPage mode="login" />} />
          <Route path="signup" element={<AuthPage mode="signup" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <StorageNotice />
      </BrowserRouter>
    </MovieDataProvider>
  )
}

export default App
