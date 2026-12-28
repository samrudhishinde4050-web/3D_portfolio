
import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  School,
  CalendarDays,
  Award
} from "lucide-react";

const educationData = [
  {
    degree: "B.Tech – Computer Science",
    institution: "Dr. J. J. Magdum College of Engineering",
    university: "Shivaji University",
    year: "2026",
    result: "CGPA: 8.22 / 10",
    icon: GraduationCap,
    level: "Bachelor's Degree"
  },
  {
    degree: "Diploma",
    institution: "Institute of Civil and Rural Engineering",
    location: "Gargoti, Kolhapur",
    year: "2023",
    result: "Percentage: 82.17%",
    icon: BookOpen,
    level: "Diploma"
  },
  {
    degree: "SSC",
    institution: "Maharashtra State Board",
    location: "Maharashtra",
    year: "2020",
    result: "Percentage: 89.2%",
    icon: School,
    level: "Secondary Education"
  }
];

function Education() {
  return (
    <section className="education-section" id="education">

      <div className="education-heading">
        <p className="section-tag">MY ACADEMIC BACKGROUND</p>

        <h2>
          My <span>Education</span>
        </h2>

        <p>
          Building my technical foundation through education
          and continuous learning.
        </p>
      </div>

      <div className="education-grid">
        {educationData.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="education-card"
              key={item.degree}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15
              }}
              whileHover={{ y: -8 }}
            >

              <div className="education-card-top">
                <div className="education-icon">
                  <Icon size={30} />
                </div>

                <span className="education-level">
                  {item.level}
                </span>
              </div>

              <h3>{item.degree}</h3>

              <h4>{item.institution}</h4>

              <p className="education-university">
                {item.university || item.location}
              </p>

              <div className="education-info">

                <div>
                  <CalendarDays size={17} />
                  <span>{item.year}</span>
                </div>

                <div>
                  <Award size={17} />
                  <span>{item.result}</span>
                </div>

              </div>

            </motion.div>
          );
        })}
      </div>

    </section>
  );
}

export default Education;
