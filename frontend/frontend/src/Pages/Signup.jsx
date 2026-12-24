
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Signup.css'
import api from '../api/axios'

function Signup() {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
const [error, setError] = useState('')
const [success, setSuccess] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')



async function handleSignup(event) {
  event.preventDefault()

  setError('')
  setSuccess('')

  if (password !== confirmPassword) {
    setError('Passwords do not match.')
    return
  }

  if (password.length < 8) {
    setError('Password must contain at least 8 characters.')
    return
  }

  setLoading(true)

  try {
    await api.post('/auth/signup', {
      name: name.trim(),
      email: email.trim(),
      password
    })

    setSuccess('Account created successfully! Redirecting to login...')

    setTimeout(() => {
      window.location.href = '/'
    }, 1200)

  } catch (error) {
    console.error('Signup error:', error.response?.data || error.message)

    setError(
      error.response?.data?.message ||
      'Unable to create account. Please try again.'
    )

  } finally {
    setLoading(false)
  }
}



  return (
    <div className="signup-container">

      <section className="signup-section">

        <div className="signup-card">

          <div className="signup-logo">
            <div className="logo-icon">◆</div>
          </div>

          <div className="signup-heading">
            <span className="welcome-tag">GET STARTED</span>
            <h1>Create your account</h1>
            <p>Enter your details to get started.</p>
          </div>

          <form onSubmit={handleSignup}>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Email Address</label>

              <input
                id="signup-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-password">Password</label>

              <input
                id="signup-password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={8}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirm-password">Confirm Password</label>

              <input
                id="confirm-password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                minLength={8}
                required
              />
            </div>
            {error && <p className="login-error">{error}</p>}
{success && <p className="profile-message">{success}</p>}
            <button
  type="submit"
  className="signup-button"
  disabled={loading}
>
  {loading ? 'Creating Account...' : 'Create Account →'}
</button>

          </form>

          <p className="signin-link">
            Already have an account? <Link to="/">Sign in</Link>
          </p>

          <p className="signup-footer">
            © 2026 All rights reserved.
          </p>

        </div>

      </section>

    </div>
  )
}

export default Signup
