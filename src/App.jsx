import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { getSession, initializeSeedData, getParcels } from './utils'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'
import ParcelDetail from './pages/ParcelDetail'
import Track from './pages/Track'

function ProtectedRoute({ children }) {
  const session = getSession()
  if (!session.logged_in) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  useEffect(() => {
    if (!localStorage.getItem('parcels')) {
      initializeSeedData()
    }
  }, [])

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/track" element={<Track />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/register"
          element={
            <ProtectedRoute>
              <Register />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parcel/:id"
          element={
            <ProtectedRoute>
              <ParcelDetail />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}
