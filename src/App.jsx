
import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
       <Projects />

      <section id="projects">
        <h2>My Projects</h2>
      </section>

      <section id="experience">
        <h2>Experience</h2>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
      </section>
    </>
  );
}

export default App;
