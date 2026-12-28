
import React from "react";
import { motion } from "framer-motion";
import { Download, Code2, Database, Laptop } from "lucide-react";

function About() {
  return (
    <section className="about-section" id="about">
      <motion.div
        className="about-image"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="about-image-frame">
          <img
            src="/images/profile.png"
            alt="Samrudhi Shinde - Full Stack Developer"
          />
        </div>
      </motion.div>

      <motion.div
        className="about-content"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-tag">GET TO KNOW ME</p>

        <h2>
          About <span>Me</span>
        </h2>

        <h3>Full Stack Developer</h3>

        <p className="about-description">
          I am Samrudhi Shinde, a Computer Science graduate
          with an interest in Full Stack Development.
          I have worked with Java, Spring Boot, JDBC,
          MySQL, React.js, HTML and CSS.
        </p>

        <p className="about-description">
          I developed a Government Healthcare Management
          System to help reduce paperwork in government
          hospitals and support online registration,
          doctor availability and hospital services.
        </p>

        <p className="about-description">
          I am also learning Node.js, Express.js and MongoDB
          to expand my full stack development knowledge.
        </p>

        <div className="about-highlights">
          <div className="highlight-item">
            <Code2 />
            <span>Frontend Development</span>
          </div>

          <div className="highlight-item">
            <Database />
            <span>Backend Development</span>
          </div>

          <div className="highlight-item">
            <Laptop />
            <span>Web Applications</span>
          </div>
        </div>

        <a
          href="/documents/Samruddhi_Shinde_Fullstack.pdf"
          download
          className="about-resume-btn"
        >
          <Download size={18} />
          Download Resume
        </a>
      </motion.div>
    </section>
  );
}

export default About;
