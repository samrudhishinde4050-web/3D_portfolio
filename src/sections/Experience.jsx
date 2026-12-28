
import React from "react";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  Laptop
} from "lucide-react";

const experiences = [
  {
    company: "Platominds Pvt. Ltd.",
    role: "Full Stack Development Intern",
    duration: "June 2025 – September 2025",
    type: "Internship",
    icon: BriefcaseBusiness,
    description:
      "Worked on backend development and application features using Java technologies. Gained practical experience in building CRUD operations and REST APIs.",
    technologies: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "JDBC",
      "MySQL",
      "REST APIs",
      "Git"
    ]
  },
  {
    company: "iGAP Technology",
    role: "Web Development Intern",
    duration: "June 2024 – August 2024",
    type: "Internship",
    icon: Laptop,
    description:
      "Worked on a jewelry shop website and gained practical experience in frontend development, creating web pages and improving website layouts.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap"
    ]
  }
];

function Experience() {
  return (
    <section className="experience-section" id="experience">

      <div className="experience-heading">
        <p className="section-tag">MY PROFESSIONAL JOURNEY</p>

        <h2>
          Work <span>Experience</span>
        </h2>

        <p>
          My internship experiences and practical
          exposure to software development.
        </p>
      </div>

      <div className="experience-timeline">

        {experiences.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="experience-card"
              key={item.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2
              }}
            >

              <div className="experience-icon">
                <Icon size={26} />
              </div>

              <div className="experience-content">

                <div className="experience-top">
                  <div>
                    <span className="experience-type">
                      {item.type}
                    </span>

                    <h3>{item.role}</h3>

                    <h4>{item.company}</h4>
                  </div>

                  <div className="experience-date">
                    <CalendarDays size={17} />
                    <span>{item.duration}</span>
                  </div>
                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                <div className="experience-technologies">
                  {item.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

              </div>

            </motion.div>
          );
        })}

      </div>

    </section>
  );
}

export default Experience;
