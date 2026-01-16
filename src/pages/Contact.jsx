export default function Contact() {
  return (
    <section className="contact">
      <div className="section-container">
        <h2>Get In Touch</h2>
        <div className="contact-content">
          <p>I'm always interested in hearing about new projects and opportunities. Feel free to reach out!</p>
          <div className="contact-methods">
            <a href="mailto:asad.altaf@email.com" className="contact-card">
              <span className="contact-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p>asad.altaf@email.com</p>
              </div>
            </a>
            <a href="tel:+923001234567" className="contact-card">
              <span className="contact-icon">📱</span>
              <div>
                <h4>Phone</h4>
                <p>+92 300 1234567</p>
              </div>
            </a>
            <a href="#" className="contact-card">
              <span className="contact-icon">📍</span>
              <div>
                <h4>Location</h4>
                <p>Lahore, Pakistan</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
