
import React from "react";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <section id="home" style={{ padding: "150px 7%" }}>
        <h1>Hi, I'm Samrudhi Shinde</h1>
        <h2>Full Stack Developer</h2>
      </section>

      <section id="about" style={{ minHeight: "400px", padding: "100px 7%" }}>
        <h2>About Me</h2>
      </section>

      <section id="skills" style={{ minHeight: "400px", padding: "100px 7%" }}>
        <h2>My Skills</h2>
      </section>

      <section id="projects" style={{ minHeight: "400px", padding: "100px 7%" }}>
        <h2>My Projects</h2>
      </section>

      <section id="experience" style={{ minHeight: "400px", padding: "100px 7%" }}>
        <h2>Experience</h2>
      </section>

      <section id="contact" style={{ minHeight: "400px", padding: "100px 7%" }}>
        <h2>Contact Me</h2>
      </section>
    </>
  );
}

export default App;
