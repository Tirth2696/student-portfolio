import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header
        name="Tirth Panchal"
        role="Computer Engineering Student"
      />

      <About />

      <Skills
        skills={["HTML", "CSS", "JavaScript", "React", "Node.js"]}
      />

      <Projects />

      <Footer />
    </>
  );
}

export default App;