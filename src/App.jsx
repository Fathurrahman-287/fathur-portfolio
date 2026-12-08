
import GooeyNav from "./component/GooeyNav.jsx";
import Hero from "./component/Hero.jsx";
import About from "./component/About.jsx";
import Skills from "./component/skill.jsx";
import Projects from "./component/project.jsx";
import Experience from "./component/experience.jsx";
import Contact from "./component/contact.jsx";

import "./App.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function App() {
  return (
    <>
      <header className="navbar">
        <GooeyNav items={navItems} />
      </header>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      <footer>
        <p>© 2026 Fathur Rahman. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
