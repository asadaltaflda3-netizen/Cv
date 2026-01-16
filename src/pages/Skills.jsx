export default function Skills() {
  return (
    <section className="skills-section">
      <div className="section-container">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h4>Frontend</h4>
            <div className="skill-item">
              <div className="skill-name">React.js</div>
              <div className="bar"><div className="fill" style={{width:'92%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">HTML/CSS</div>
              <div className="bar"><div className="fill" style={{width:'95%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">JavaScript</div>
              <div className="bar"><div className="fill" style={{width:'88%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">Tailwind CSS</div>
              <div className="bar"><div className="fill" style={{width:'85%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">Vue.js</div>
              <div className="bar"><div className="fill" style={{width:'75%'}}></div></div>
            </div>
          </div>

          <div className="skill-category">
            <h4>Backend</h4>
            <div className="skill-item">
              <div className="skill-name">Node.js</div>
              <div className="bar"><div className="fill" style={{width:'82%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">Express.js</div>
              <div className="bar"><div className="fill" style={{width:'80%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">MongoDB</div>
              <div className="bar"><div className="fill" style={{width:'78%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">REST APIs</div>
              <div className="bar"><div className="fill" style={{width:'85%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">PostgreSQL</div>
              <div className="bar"><div className="fill" style={{width:'72%'}}></div></div>
            </div>
          </div>

          <div className="skill-category">
            <h4>Tools & Others</h4>
            <div className="skill-item">
              <div className="skill-name">Git & GitHub</div>
              <div className="bar"><div className="fill" style={{width:'90%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">Responsive Design</div>
              <div className="bar"><div className="fill" style={{width:'92%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">Figma</div>
              <div className="bar"><div className="fill" style={{width:'75%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">UI/UX Design</div>
              <div className="bar"><div className="fill" style={{width:'80%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name">Firebase</div>
              <div className="bar"><div className="fill" style={{width:'70%'}}></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
