
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  // Login API integration

async function handleLogin(event) {
  event.preventDefault()

  setError('')
  setLoading(true)

  try {
    const response = await api.post('/auth/login', {
      email: email.trim(),
      password
    })

    const { accessToken, refreshToken } = response.data

    if (!accessToken || !refreshToken) {
      throw new Error('Invalid authentication response')
    }

    sessionStorage.setItem('accessToken', accessToken)
    sessionStorage.setItem('refreshToken', refreshToken)
    sessionStorage.setItem('userEmail', email.trim())

    navigate('/dashboard')

  } catch (error) {
    console.error('Login error:', error.response?.data || error.message)

    setError(
      error.response?.data?.message ||
      'Invalid email or password. Please try again.'
    )

  } finally {
    setLoading(false)
  }
}


  return (
    <div className="login-container">

      {/* Left branding section */}
      <section className="brand-section">
        <div className="brand-content">

          <div className="brand-logo">
            <div className="logo-icon">◆</div>
          </div>

          <div className="brand-message">
            <span className="brand-tag">BANKING, REIMAGINED</span>

            <h1>
              Your money.
              <br />
              Your future.
              <br />
              <span>Our priority.</span>
            </h1>

            <p>
              Experience smarter banking with security,
              simplicity and complete control over your finances.
            </p>
          </div>

          <div className="brand-footer">
            <span className="security-dot"></span>
            Secure banking experience
          </div>

        </div>

        <div className="decorative-circle circle-one"></div>
        <div className="decorative-circle circle-two"></div>
      </section>

      {/* Right login section */}
      <section className="login-section">

        <div className="login-card">

          <div className="mobile-logo">
            <div className="logo-icon">◆</div>
          </div>

          <div className="welcome-text">
            <span className="welcome-tag">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your details to access your banking dashboard.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(event.target.checked)
                  }
                />
                <span>Remember me</span>
              </label>

              <span className="forgot-password">
                Forgot password?
              </span>
            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <span>→</span>}
            </button>

          </form>

          <div className="login-divider">
            <span></span>
            <p>SECURE ACCESS</p>
            <span></span>
          </div>

          <div className="security-message">
            <span className="lock-icon">✓</span>
            Your information is protected with secure authentication.
          </div>

          <p className="signup-link">
            Don't have an account? <Link to="/signup">Create account</Link>
          </p>

          <p className="login-bottom">
            © 2026 All rights reserved.
          </p>

        </div>

      </section>

    </div>
  )
}

export default Login
