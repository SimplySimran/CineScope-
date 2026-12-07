import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from '../components/Brand.jsx'

function AuthPage({ mode }) {
  const isSignup = mode === 'signup'
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  function submitForm(event) {
    event.preventDefault()
    setMessage('Authentication isn’t connected yet. Your details haven’t been sent.')
  }

  return (
    <main className="auth-page">
      <aside className="auth-art" aria-label="Cinematic film still">
        <div className="auth-art-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A little more wonder</div>
          <h2>Find the film you didn’t know you needed.</h2>
          <p>Thoughtful recommendations. Unexpected discoveries. Your next great story starts here.</p>
        </div>
      </aside>
      <section className="auth-panel">
        <Link className="auth-back" to="/">
          <ArrowLeft aria-hidden="true" /> Back to CineScope
        </Link>
        <div className="auth-form-wrap">
          <Brand />
          <h1>{isSignup ? 'Create your account' : 'Welcome back'}</h1>
          <p className="auth-subtitle">
            {isSignup ? 'Start building a watchlist worth coming back to.' : 'Sign in to pick up where your next favorite left off.'}
          </p>
          <form className="auth-form" onSubmit={submitForm}>
            {isSignup && (
              <label className="field-label">
                Your name
                <input className="field-control" autoComplete="name" name="name" placeholder="Alex Morgan" required />
              </label>
            )}
            <label className="field-label">
              Email address
              <input className="field-control" autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
            </label>
            <label className="field-label">
              Password
              <span className="password-field">
                <input
                  className="field-control"
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  minLength={8}
                  name="password"
                  placeholder="At least 8 characters"
                  required
                  type={showPassword ? 'text' : 'password'}
                />
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="password-toggle"
                  onClick={() => setShowPassword((shown) => !shown)}
                  type="button"
                >
                  {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </button>
              </span>
            </label>
            {!isSignup && (
              <div className="auth-options">
                <label className="remember-option"><input type="checkbox" name="remember" /> Remember me</label>
                <a className="auth-inline-link" href="mailto:support@cinescope.example?subject=Password%20reset">
                  Forgot password?
                </a>
              </div>
            )}
            <button className="button-primary auth-submit" type="submit">
              {isSignup ? 'Create account' : 'Sign in'}
            </button>
            {message && <p className="auth-message" role="status">{message}</p>}
          </form>
          <p className="auth-switch">
            {isSignup ? 'Already have an account?' : 'New to CineScope?'}
            <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Sign in' : 'Create an account'}</Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default AuthPage
