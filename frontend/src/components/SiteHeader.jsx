import { useState } from 'react'
import { ArrowRight, Menu, Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import Brand from './Brand.jsx'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function submitSearch(event) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    navigate(`/discover${params.size ? `?${params.toString()}` : ''}`)
    setMenuOpen(false)
    setSearchOpen(false)
  }

  return (
    <>
      <header className="site-header">
        <Brand onClick={() => setMenuOpen(false)} />
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={() => setMenuOpen(false)} to="/" end>
            Home
          </NavLink>
          <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={() => setMenuOpen(false)} to="/discover">
            Discover
          </NavLink>
          <Link className="nav-link" onClick={() => setMenuOpen(false)} to="/#genres">
            Genres
          </Link>
        </nav>
        <div className="header-actions">
          <button
            aria-label={searchOpen ? 'Close search' : 'Search movies'}
            aria-expanded={searchOpen}
            className="icon-button"
            onClick={() => setSearchOpen((open) => !open)}
            type="button"
          >
            <Search aria-hidden="true" />
          </button>
          <span className="header-divider" />
          <Link className="header-login" onClick={() => setMenuOpen(false)} to="/login">
            Log in
          </Link>
          <Link className="header-signup" onClick={() => setMenuOpen(false)} to="/signup">
            Get started
          </Link>
          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <AnimatePresence>
          {searchOpen && (
            <motion.form
              animate={{ opacity: 1, y: 0 }}
              className="search-popover"
              exit={{ opacity: 0, y: -6 }}
              initial={{ opacity: 0, y: -6 }}
              onSubmit={submitSearch}
            >
              <Search aria-hidden="true" />
              <input
                autoFocus
                aria-label="Search movie titles"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search movies..."
                value={query}
              />
              <button className="icon-button" aria-label="View search results" type="submit">
                <ArrowRight aria-hidden="true" />
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </header>
      <Outlet />
    </>
  )
}

export default SiteHeader
