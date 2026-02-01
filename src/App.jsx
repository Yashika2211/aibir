import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Browse from './pages/Browse'
import Analytics from './pages/Analytics'
import Guidance from './pages/Guidance'
import ColdEmail from './pages/ColdEmail'
import { StudentProvider } from './context/StudentContext'
import './App.css'

function App() {
  return (
    <StudentProvider>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/guidance" element={<Guidance />} />
            <Route path="/cold-email" element={<ColdEmail />} />
          </Routes>
        </main>
      </div>
    </StudentProvider>
  )
}

export default App