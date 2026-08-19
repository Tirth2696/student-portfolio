import Achievements from "../Components/Achievements";
import About from "../Components/About";
import Skills from "../Components/Skills";

function Home() {
  return (
    <>
      <header>
        <div className="hero-card">
          <span className="badge">WELCOME TO MY PORTFOLIO</span>

          <h1>
            Hi, I'm <span>TIRTH PANCHAL</span>
          </h1>

          <h3>Frontend Developer</h3>

          <p>
            I create modern, responsive and user-friendly websites
            using React and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="/projects">View Projects</a>
            <a href="/contact">Contact Me</a>
          </div>
        </div>
      </header>

      <About />
      <Skills />
      <Achievements />
    </>
  );
}

export default Home;