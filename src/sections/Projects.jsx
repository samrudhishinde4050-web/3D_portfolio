
import React from "react";
import { motion } from "framer-motion";
import {
  Hospital,
  Leaf,
  CloudSun,
  Coffee
} from "lucide-react";

const projects = [
  {
    title: "Government Healthcare System",
    category: "Final Year Project",
    description:
      "A healthcare management system designed to reduce paperwork in government hospitals. It supports online registration, doctor availability and hospital service management.",
    technologies: [
      "Python",
      "Django REST API",
      "Kivy",
      "PostgreSQL",
      "Machine Learning"
    ],
    icon: Hospital,
    number: "01"
  },
  {
    title: "Carbon Footprint Monitoring System",
    category: "Full Stack Project",
    description:
      "A system designed to help users monitor carbon emissions. The backend includes user registration, login, JWT authentication and role-based access.",
    technologies: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "JWT",
      "REST API"
    ],
    icon: Leaf,
    number: "02"
  },
  {
    title: "Weather Intelligence Pro",
    category: "Web Development Project",
    description:
      "A weather-focused web project created to present weather information through a user-friendly interface.",
    technologies: [
      "Weather Project",
      "Git",
      "GitHub"
    ],
    icon: CloudSun,
    number: "03"
  },
  {
    title: "Coffee Culture",
    category: "Frontend Project",
    description:
      "A coffee shop website with a multi-page layout, attractive design and a warm coffee-inspired color theme.",
    technologies: [
      "HTML5",
      "CSS3",
      "Bootstrap"
    ],
    icon: Coffee,
    number: "04"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">

      <div className="projects-heading">
        <p className="section-tag">MY RECENT WORK</p>

        <h2>
          My <span>Projects</span>
        </h2>

        <p>
          Some projects I have developed during
          my learning journey and practical experience.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.div
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15
              }}
              whileHover={{ y: -10 }}
            >

              <div className="project-top">
                <div className="project-icon">
                  <Icon size={30} />
                </div>

                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

            </motion.div>
          );
        })}
      </div>

    </section>
  );
}

export default Projects;
