export default function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">Asad Altaf</h1>
          <p className="hero-subtitle">Frontend Developer & MERN Stack Specialist</p>
          <p className="hero-description">
            Building beautiful, responsive, and high-performance web applications with modern technologies
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => window.scrollTo(0, 0)}>Get In Touch</button>
            <button className="btn btn-secondary" onClick={() => window.scrollTo(0, 0)}>View My Work</button>
          </div>
          <div className="social-links">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social">LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social">GitHub</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social">Twitter</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/src/assets/images/WhatsApp Image 2025-11-03 at 17.46.28_93823b1d.jpg" alt="Asad Altaf" />
        </div>
      </div>
    </section>
  )
}
