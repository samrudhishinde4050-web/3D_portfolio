
import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />

      <section id="skills">
        <h2>My Skills</h2>
      </section>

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
