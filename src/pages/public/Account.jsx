import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react'

export default function Account() {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  const isRegister = mode === 'register'

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage(
      isRegister
        ? 'Registration will be available when customer authentication is connected.'
        : 'Sign-in will be available when customer authentication is connected.'
    )
  }

  return (
    <section className="account-page">
      <div className="account-container">
        <div className="account-intro">
          <span className="account-eyebrow">WELCOME TO AURAÉ</span>
          <h1>{isRegister ? 'Create your account.' : 'Welcome back.'}</h1>
          <p>
            {isRegister
              ? 'Join AURAÉ and make every beauty ritual a little more personal.'
              : 'Sign in to enjoy a more personal shopping experience.'}
          </p>
        </div>

        <div className="account-card">
          <div className="account-tabs">
            <button
              type="button"
              className={!isRegister ? 'active' : ''}
              onClick={() => {
                setMode('login')
                setMessage('')
              }}
            >
              Sign In
            </button>

            <button
              type="button"
              className={isRegister ? 'active' : ''}
              onClick={() => {
                setMode('register')
                setMessage('')
              }}
            >
              Create Account
            </button>
          </div>

          <form className="account-form" onSubmit={handleSubmit}>
            {isRegister && (
              <div className="account-field">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="account-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="account-field">
              <label htmlFor="password">Password</label>
              <div className="password-input-wrap">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {!isRegister && (
              <div className="account-form-options">
                <label className="remember-option">
                  <input type="checkbox" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() => setMessage('Password recovery will be available when authentication is connected.')}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="account-submit">
              {isRegister ? 'Create Account' : 'Sign In'}
              <ArrowRight size={17} />
            </button>

            {message && (
              <p className="account-message" role="status">{message}</p>
            )}
          </form>

          <div className="account-security">
            <ShieldCheck size={17} />
            <span>Your personal details are treated with care.</span>
          </div>
        </div>

        <p className="account-shop-link">
          New to AURAÉ? <Link to="/shop">Explore our collection</Link>
        </p>
      </div>
    </section>
  )
}