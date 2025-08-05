import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import DeviceSetup from './pages/DeviceSetup'
import AppConfiguration from './pages/AppConfiguration'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/device-setup" element={<DeviceSetup />} />
        <Route path="/app-configuration" element={<AppConfiguration />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App