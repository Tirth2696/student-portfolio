function Projects() {
  const projects = [
    {
      title: "Student Portfolio",
      description:
        "A personal portfolio website built using React with reusable components.",
      tech: "React • Vite • CSS",
    },
    {
      title: "Campus Management System",
      description:
        "A web application for managing college events and registrations.",
      tech: "React • Node.js • MySQL",
    },
    {
      title: "Customer Churn Analysis",
      description:
        "An exploratory data analysis project using Python and data science techniques.",
      tech: "Python • Pandas • Matplotlib",
    },
  ];

  return (
    <section id="projects">
      <span className="section-tag">MY WORK</span>

      <h2>Featured Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-top">
              <span>PROJECT 0{index + 1}</span>
              <span>↗</span>
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;