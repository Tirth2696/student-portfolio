function Skills({ skills }) {
  return (
    <section id="skills">
      <span className="section-tag">MY TOOLKIT</span>

      <h2>Skills & Technologies</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <span className="skill-number">0{index + 1}</span>
            <h3>{skill}</h3>
            <p>Technology I use to build projects.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
