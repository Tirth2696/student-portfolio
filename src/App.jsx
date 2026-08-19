import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Projects from "./Components/Projects";
import Contact from "./Pages/Contact";
import About from "./Components/About";
import Navbar from "./Components/Navbar";
import NotFound from "./Pages/NotFound";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>
<Route path="/" element={<Home />} />
<Route path="/projects" element={<Projects />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;