import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

// Components
import SplashScreen from './components/SplashScreen'
import LoginRegister from './components/LoginRegister'
import Dashboard from './components/Dashboard'
import Games from './components/Games'
import Earn from './components/Earn'
import Profile from './components/Profile'
import BottomNavigation from './components/BottomNavigation'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Simulate splash screen loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Apply dark theme
    document.documentElement.classList.add('dark')
  }, [])

  if (isLoading) {
    return <SplashScreen />
  }

  if (!isAuthenticated) {
    return <LoginRegister onLogin={() => setIsAuthenticated(true)} />
  }

  return (
    <Router>
      <div className="app-background min-h-screen">
        <div className="pb-20"> {/* Add padding for bottom navigation */}
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/games" element={<Games />} />
            <Route path="/earn" element={<Earn />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
        <BottomNavigation />
      </div>
    </Router>
  )
}

export default App

