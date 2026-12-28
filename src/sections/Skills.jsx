
import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Server,
  Database,
  GitBranch,
  BookOpen
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "C++", "JavaScript"]
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: ["HTML5", "CSS3", "React.js", "Bootstrap"]
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Spring Boot", "JDBC", "REST APIs"]
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "PostgreSQL"]
  },
  {
    title: "Tools & Technologies",
    icon: GitBranch,
    skills: ["Git", "GitHub", "Postman", "VS Code"]
  },
  {
    title: "Currently Learning",
    icon: BookOpen,
    skills: ["Node.js", "Express.js", "MongoDB"]
  }
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <p className="section-tag">MY TECHNICAL KNOWLEDGE</p>
        <h2>My <span>Skills</span></h2>
        <p>
          Technologies and tools I have worked with
          and continue to explore.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="skill-icon">
                <Icon size={28} />
              </div>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
