import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import Signup from './pages/Signup'
import TransactionHistory from './pages/TransactionHistory'
import Profile from './pages/Profile'
import Dashboard from './pages/Dashboard'
import Transaction from './pages/Transaction'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/deposit" element={<Transaction type="deposit" />} />
        <Route path="/transactions" element={<TransactionHistory />} />
<Route path="/profile" element={<Profile />} />
        <Route path="/withdraw" element={<Transaction type="withdraw" />} />
        <Route path="/transfer" element={<Transaction type="transfer" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App