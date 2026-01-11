import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Trends from './pages/Trends'
import Sharing from './pages/Sharing'
import Map from './pages/Map'
import Camera from './pages/Camera'

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="tabbar">
          <NavLink to="/" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>
            Home
          </NavLink>
          <NavLink to="/trends" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>
            Trends
          </NavLink>
          <NavLink to="/sharing" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>
            Sharing
          </NavLink>
          <NavLink to="/map" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>
            Map
          </NavLink>
          <NavLink to="/camera" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>
            Camera
          </NavLink>
        </nav>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trends" element={<Trends />} />
            <Route path="/sharing" element={<Sharing />} />
            <Route path="/map" element={<Map />} />
            <Route path="/camera" element={<Camera />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
