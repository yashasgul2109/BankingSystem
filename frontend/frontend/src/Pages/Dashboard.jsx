
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const response = await api.get('/dashboard')
        setUser(response.data)
      } catch (err) {
  console.error('Dashboard API error:', {
    status: err.response?.status,
    data: err.response?.data,
    message: err.message
  })

  setError(
    err.response?.data?.message ||
    `Unable to load account details (${err.response?.status || 'Network Error'}).`
  )
}finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  function handleLogout() {
    sessionStorage.clear()
    navigate('/')
  }

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>
  }

  if (error) {
    return <div className="dashboard-loading">{error}</div>
  }

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="sidebar-logo">
          <span>◆</span>
          <h2>My Account</h2>
        </div>

        <nav className="sidebar-nav">
          <Link to="/dashboard">Overview</Link>
          <Link to="/transactions">Transactions</Link>
          <Link to="/transfer">Transfer Money</Link>
          <Link to="/profile">My Profile</Link>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <p>Welcome back, {user.name}</p>
            <h1>Dashboard</h1>
          </div>

          <div className="user-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </header>

        <section className="balance-card">
          <div>
            <p>Total Available Balance</p>

            <h2>
              ₹ {Number(user.balance).toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </h2>

            <span>Account Number: {user.accountNumber}</span>
          </div>

          <div className="balance-icon">₹</div>
        </section>

        <section className="quick-actions">
          <h2>Quick Actions</h2>

          <div className="action-grid">
            <button onClick={() => navigate('/deposit')}>
              Deposit Money <span>＋</span>
            </button>

            <button onClick={() => navigate('/withdraw')}>
              Withdraw Money <span>−</span>
            </button>

            <button onClick={() => navigate('/transfer')}>
              Transfer Money <span>→</span>
            </button>
          </div>
        </section>

        <section className="transactions">
          <div className="section-heading">
            <h2>Recent Transactions</h2>
            <button onClick={() => navigate('/transactions')}>
              View All
            </button>
          </div>

          <div className="empty-transactions">
            <div>↔</div>
            <h3>Transaction History</h3>
            <p>Your account transactions will appear here.</p>
          </div>
        </section>

      </main>
    </div>
  )
}

export default Dashboard
