import './App.css'
import { useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')

  const pages = {
    home: <Home />,
    about: <About />,
    skills: <Skills />,
    experience: <Experience />,
    projects: <Projects />,
    contact: <Contact />,
    privacy: <PrivacyPolicy />,
    terms: <TermsOfService />
  }

  const handleNavClick = (page) => {
    setCurrentPage(page)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <input type="checkbox" id="dark" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />

      <div className="app">
        {/* NAVBAR */}
        <nav>
          <div className="nav">
            <div className="logo" onClick={() => handleNavClick('home')} style={{cursor: 'pointer'}}>Asad Altaf</div>
            <ul>
              <li><a onClick={() => handleNavClick('home')} style={{cursor: 'pointer'}}>Home</a></li>
              <li><a onClick={() => handleNavClick('about')} style={{cursor: 'pointer'}}>About</a></li>
              <li><a onClick={() => handleNavClick('skills')} style={{cursor: 'pointer'}}>Skills</a></li>
              <li><a onClick={() => handleNavClick('experience')} style={{cursor: 'pointer'}}>Experience</a></li>
              <li><a onClick={() => handleNavClick('projects')} style={{cursor: 'pointer'}}>Projects</a></li>
              <li><a onClick={() => handleNavClick('contact')} style={{cursor: 'pointer'}}>Contact</a></li>
            </ul>
            <label htmlFor="dark" className="toggle">
              <span className="toggle-icon">🌙</span>
            </label>
          </div>
        </nav>

        {/* PAGE CONTENT */}
        {pages[currentPage]}

        {/* FOOTER */}
        <footer>
          <div className="footer-content">
            <p>&copy; 2026 Asad Altaf. All rights reserved.</p>
            <div className="footer-links">
              <a onClick={() => handleNavClick('privacy')} style={{cursor: 'pointer'}}>Privacy Policy</a>
              <a onClick={() => handleNavClick('terms')} style={{cursor: 'pointer'}}>Terms of Service</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
