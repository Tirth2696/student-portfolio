function Projects() {
  return (
    <main>
      <section id="projects">
        <span className="section-tag">MY WORK</span>

        <h2>Featured Projects</h2>

        <p>
          Here are some of the projects I have worked on using
          modern web technologies.
        </p>

        <div className="project-grid">

          <div className="project-card">
            <div className="project-top">
              <span>01</span>
              <span>WEB</span>
            </div>

            <h3>Portfolio Website</h3>

            <p>
              A modern responsive portfolio website created using
              React and CSS.
            </p>

            <div className="project-tech">
              React • CSS • JavaScript
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <span>02</span>
              <span>WEB</span>
            </div>

            <h3>E-Commerce Website</h3>

            <p>
              A responsive e-commerce interface with products,
              navigation and modern UI design.
            </p>

            <div className="project-tech">
              React • JavaScript • CSS
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <span>03</span>
              <span>APP</span>
            </div>

            <h3>Task Manager</h3>

            <p>
              A simple task management application with an
              interactive and user-friendly interface.
            </p>

            <div className="project-tech">
              React • useState • CSS
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Projects;