
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Profile.css'

function Profile() {
  const navigate = useNavigate()

  const [name, setName] = useState(
    sessionStorage.getItem('userName') || ''
  )
  const [email, setEmail] = useState(
    sessionStorage.getItem('userEmail') || ''
  )
  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState('')

  function handleSave(e) {
    e.preventDefault()

    sessionStorage.setItem('userName', name)
    sessionStorage.setItem('userEmail', email)

    setEditing(false)
    setMessage('Profile saved locally. Backend integration is pending.')
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div>
          <h1>My Profile</h1>
          <p>Manage your personal account details.</p>
        </div>
        <button onClick={() => navigate('/dashboard')}>
          ← Dashboard
        </button>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {name ? name.charAt(0).toUpperCase() : 'U'}
        </div>

        <h2>Account Information</h2>

        <form onSubmit={handleSave}>
          <label>Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={!editing}
            placeholder="Enter your name"
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={!editing}
            placeholder="Enter your email"
          />

          {message && <p className="profile-message">{message}</p>}

          {editing ? (
            <div className="profile-buttons">
              <button type="submit">Save Changes</button>
              <button
                type="button"
                className="cancel-button"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMessage('')
                setEditing(true)
              }}
            >
              Edit Profile
            </button>
          )}
        </form>
      </div>
    </div>
  )
}

export default Profile
