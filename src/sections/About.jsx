
import React, { useState } from "react";

import {
  motion,
  useMotionValue,
  useSpring
} from "framer-motion";

import {
  Code2,
  Database,
  Laptop,
  Download,
  ArrowRight,
  Sparkles
} from "lucide-react";

const tabData = {
  about: {
    title: "About Me",
    description:
      "I am a Full Stack Developer with a background in Computer Science. I enjoy building responsive and user-friendly web applications using modern technologies.",
    points: [
      "Knowledge of Java, Spring Boot, React.js and MySQL.",
      "Understanding of frontend and backend development.",
      "Interested in developing practical software solutions."
    ]
  },

  experience: {
    title: "My Experience",
    description:
      "I completed internships at Platominds Pvt. Ltd. and iGAP Technology, where I gained practical experience in software and web development.",
    points: [
      "Worked with Java, Spring Boot, JDBC and MySQL.",
      "Developed REST APIs and performed CRUD operations.",
      "Worked on frontend development using HTML, CSS, JavaScript and React.js."
    ]
  },

  learning: {
    title: "Currently Learning",
    description:
      "I am continuously improving my development skills and exploring technologies used in modern full stack applications.",
    points: [
      "Learning Node.js and Express.js.",
      "Building basic understanding of MongoDB.",
      "Improving my React.js and backend development skills."
    ]
  }
};

const About = () => {
  const [activeTab, setActiveTab] = useState("about");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(mouseY, {
    stiffness: 150,
    damping: 20
  });

  const rotateY = useSpring(mouseX, {
    stiffness: 150,
    damping: 20
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    mouseX.set((x - centerX) / 20);
    mouseY.set((centerY - y) / 20);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentTab = tabData[activeTab];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Profile Image */}
        <motion.div
          className="about-image-area"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="about-image-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d"
            }}
          >
            <div className="about-image-inner">
              <img
                src="/images/profile.png"
                alt="Samrudhi Shinde"
                className="about-profile-image"
              />
            </div>

            <motion.div
              className="about-floating-badge badge-code"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity
              }}
            >
              <Code2 size={20} />
              <span>Developer</span>
            </motion.div>

            <motion.div
              className="about-floating-badge badge-spark"
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity
              }}
            >
              <Sparkles size={20} />
              <span>Creative Mind</span>
            </motion.div>
          </motion.div>

          <div className="about-orbit orbit-one"></div>
          <div className="about-orbit orbit-two"></div>
        </motion.div>

        {/* About Content */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-tag">
            <Sparkles size={16} />
            GET TO KNOW ME
          </span>

          <h2 className="about-title">
            About <span>Me</span>
          </h2>

          <h3 className="about-role">
            Full Stack Developer
          </h3>

          <p className="about-intro">
            I am a Computer Science graduate with an interest in
            developing web applications. I enjoy working on both
            frontend and backend technologies and creating
            practical solutions through code.
          </p>

          {/* Tabs */}
          <div className="about-tabs">
            <button
              className={`about-tab ${
                activeTab === "about" ? "active" : ""
              }`}
              onClick={() => setActiveTab("about")}
            >
              About
            </button>

            <button
              className={`about-tab ${
                activeTab === "experience" ? "active" : ""
              }`}
              onClick={() => setActiveTab("experience")}
            >
              Experience
            </button>

            <button
              className={`about-tab ${
                activeTab === "learning" ? "active" : ""
              }`}
              onClick={() => setActiveTab("learning")}
            >
              Learning
            </button>
          </div>

          {/* Tab Content */}
          <motion.div
            className="about-tab-content"
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3>{currentTab.title}</h3>

            <p>{currentTab.description}</p>

            <ul>
              {currentTab.points.map((point, index) => (
                <li key={index}>
                  <span className="about-check">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Highlight Cards */}
          <div className="about-highlights">

            <motion.div
              className="about-highlight-card"
              whileHover={{ y: -8 }}
            >
              <Code2 size={25} />
              <h4>Frontend</h4>
              <p>Responsive UI Development</p>
            </motion.div>

            <motion.div
              className="about-highlight-card"
              whileHover={{ y: -8 }}
            >
              <Database size={25} />
              <h4>Backend</h4>
              <p>APIs and Database</p>
            </motion.div>

            <motion.div
              className="about-highlight-card"
              whileHover={{ y: -8 }}
            >
              <Laptop size={25} />
              <h4>Projects</h4>
              <p>Practical Applications</p>
            </motion.div>

          </div>

          {/* Buttons */}
          <div className="about-buttons">

            <a
              href="/documents/Samrudhi_Shinde_Fullstack.pdf"
              download
              className="about-resume-btn"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="#contact"
              className="about-contact-btn"
            >
              Let's Connect
              <ArrowRight size={18} />
            </a>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
