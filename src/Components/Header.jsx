function Header({ name, role }) {
  return (
    <header>
      <div className="hero-card">
        <span className="badge">● Available for Opportunities</span>

        <h1>
          {name.split(" ")[0]} <span>{name.split(" ")[1]}</span>
        </h1>

        <h3>{role}</h3>

        <p>
          Passionate about building modern web applications,
          solving real-world problems and exploring new technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects">View Projects</a>
          <a href="#about">About Me</a>
        </div>
      </div>
    </header>
  );
}

export default Header;
