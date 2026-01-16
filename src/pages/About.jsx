export default function About() {
  return (
    <section className="about">
      <div className="section-container">
        <h2>About Me</h2>
        <div className="about-content">
          <p>
            I'm a passionate front-end developer with a strong foundation in web technologies. 
            I specialize in creating clean, responsive, and user-friendly interfaces using React, 
            Node.js, and MongoDB. With a keen eye for design and a commitment to best practices, 
            I deliver high-quality solutions that meet business objectives.
          </p>
          <p>
            My journey in web development started with a passion for creating beautiful user experiences. 
            Over the years, I've honed my skills in modern web technologies and best practices. 
            I believe in writing clean, maintainable code and following industry standards.
          </p>
          <p>
            When I'm not coding, I love exploring new technologies, contributing to open-source projects, 
            and sharing knowledge with the developer community. I'm always eager to learn and grow professionally.
          </p>
          <div className="about-stats">
            <div className="stat">
              <h3>1</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat">
              <h3>10+</h3>
              <p>Projects Completed</p>
            </div>
            {/* <div className="stat">
              <h3></h3>
              <p>Happy Clients</p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  )
}
