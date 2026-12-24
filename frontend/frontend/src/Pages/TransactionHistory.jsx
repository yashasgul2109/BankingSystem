
import { useNavigate } from 'react-router-dom'
import './TransactionHistory.css'

function TransactionHistory() {
  const navigate = useNavigate()

  // Temporary data until backend integration
  const transactions = []

  return (
    <div className="history-page">
      <div className="history-header">
        <div>
          <h1>Transaction History</h1>
          <p>View all your account transactions.</p>
        </div>
        <button onClick={() => navigate('/dashboard')}>
          ← Dashboard
        </button>
      </div>

      <div className="history-card">
        <div className="history-filters">
          <h2>All Transactions</h2>
          <span>{transactions.length} Transactions</span>
        </div>

        {transactions.length === 0 ? (
          <div className="history-empty">
            <div className="history-icon">↔</div>
            <h3>No transactions yet</h3>
            <p>Your deposits, withdrawals and transfers will appear here.</p>
          </div>
        ) : (
          <div className="history-list">
            {transactions.map((item) => (
              <div className="history-item" key={item.id}>
                <div>
                  <h3>{item.type}</h3>
                  <p>{item.date}</p>
                </div>
                <strong>₹{item.amount}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default TransactionHistory
