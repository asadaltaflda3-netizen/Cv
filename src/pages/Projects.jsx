export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "React • MongoDB • Node.js",
      description: "Full-stack e-commerce website with product catalog, shopping cart, and payment integration. Features user authentication, order management, and admin dashboard.",
      emoji: "📱"
    },
    {
      id: 2,
      title: "Educational Platform",
      category: "React • Tailwind • Firebase",
      description: "Interactive learning platform featuring course management, quizzes, and student progress tracking. Real-time notifications and progress analytics.",
      emoji: "🏫"
    },
    {
      id: 3,
      title: "Corporate Website",
      category: "React • Vite • SEO Optimized",
      description: "Modern corporate website with dynamic content, contact forms, and analytics integration. Fully responsive and optimized for search engines.",
      emoji: "💼"
    },
    {
      id: 4,
      title: "Music Streaming App",
      category: "React • REST API • Redux",
      description: "Responsive music streaming application with playlist management and user authentication. Beautiful UI with smooth animations.",
      emoji: "🎵"
    },
    {
      id: 5,
      title: "Analytics Dashboard",
      category: "React • Chart.js • Node.js",
      description: "Real-time analytics dashboard with data visualization and comprehensive reporting features. Interactive charts and filtering options.",
      emoji: "📊"
    },
    {
      id: 6,
      title: "Travel Booking System",
      category: "MERN Stack • Payment API",
      description: "Full-featured travel booking platform with search, filtering, and secure payment processing. Responsive design with mobile optimization.",
      emoji: "✈️"
    }
  ]

  return (
    <section className="projects">
      <div className="section-container">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">{project.emoji}</div>
              <h3>{project.title}</h3>
              <p className="project-category">{project.category}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-links">
                <a href="#" className="project-link">Live Demo</a>
                <a href="#" className="project-link">GitHub</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
