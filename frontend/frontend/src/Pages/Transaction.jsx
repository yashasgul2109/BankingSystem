
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Transaction.css'

const transactionConfig = {
  deposit: {
    title: 'Deposit Money',
    description: 'Add money to your account.',
    button: 'Deposit Money'
  },
  withdraw: {
    title: 'Withdraw Money',
    description: 'Withdraw money from your account.',
    button: 'Withdraw Money'
  },
  transfer: {
    title: 'Transfer Money',
    description: 'Send money to another account.',
    button: 'Transfer Money'
  }
}

function Transaction({ type }) {
  const navigate = useNavigate()

  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState('')
  const [note, setNote] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const config = transactionConfig[type]

  if (!config) {
    return (
      <div className="transaction-page">
        <h2>Invalid transaction type</h2>
        <button onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
      </div>
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    const value = Number(amount)

    if (!amount || !Number.isFinite(value) || value <= 0) {
      setError('Please enter a valid amount.')
      return
    }

    if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
      setError('Enter an amount with at most 2 decimal places.')
      return
    }

    if (type === 'transfer' && !recipient.trim()) {
      setError('Please enter the recipient account number.')
      return
    }

    setMessage('Form validated successfully. Transaction API integration is pending.')
  }

  return (
    <div className="transaction-page">
      <div className="transaction-card">
        <button
          className="back-button"
          onClick={() => navigate('/dashboard')}
        >
          ← Back to Dashboard
        </button>

        <h1>{config.title}</h1>
        <p>{config.description}</p>

        <form onSubmit={handleSubmit}>
          {type === 'transfer' && (
            <div className="form-group">
              <label>Recipient Account Number</label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter account number"
              />
            </div>
          )}

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
            />
          </div>

          <div className="form-group">
            <label>Note (Optional)</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note"
            />
          </div>

          {error && <p className="error-message">{error}</p>}
          {message && <p className="success-message">{message}</p>}

          <button type="submit" className="transaction-submit">
            {config.button}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Transaction
