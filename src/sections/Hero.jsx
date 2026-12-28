
import React from "react";
import {
  motion,
  useMotionValue,
  useSpring
} from "framer-motion";

import {
  ArrowRight,
  Mail,
  Code2,
  Atom,
  Leaf
} from "lucide-react";

import Scene from "../three/Scene";

function Hero() {
  // 3D mouse movement
  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);

  const rotateX = useSpring(rotateXValue, {
    stiffness: 100,
    damping: 20
  });

  const rotateY = useSpring(rotateYValue, {
    stiffness: 100,
    damping: 20
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    rotateYValue.set((x / rect.width - 0.5) * 20);
    rotateXValue.set(-(y / rect.height - 0.5) * 20);
  };

  const handleMouseLeave = () => {
    rotateXValue.set(0);
    rotateYValue.set(0);
  };

  return (
    <section className="hero" id="home">

      {/* LEFT CONTENT */}

      <div className="hero-content">

        <motion.p
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          WELCOME TO MY PORTFOLIO
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Hi, I'm <span>Samrudhi Shinde</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Full Stack Developer
        </motion.h2>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          I build responsive web applications and backend
          solutions using Java, Spring Boot, React.js and databases.
          I am also learning Node.js, Express.js and MongoDB.
        </motion.p>

        {/* BUTTONS */}

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <a href="#projects" className="primary-btn">
            <ArrowRight size={20} />
            Explore My Work
          </a>

          <a href="#contact" className="secondary-btn">
            <Mail size={20} />
            Contact Me
          </a>
        </motion.div>

      </div>

      {/* RIGHT 3D CONTENT */}

      <div
        className="hero-3d"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >

        <motion.div
          className="hero-scene"
          style={{
            rotateX,
            rotateY,
            transformPerspective: 1000
          }}
        >
          <Scene />
        </motion.div>

        {/* JAVA BADGE */}

        <motion.div
          className="floating-badge badge-java"
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Code2 size={23} />
          Java
        </motion.div>

        {/* REACT BADGE */}

        <motion.div
          className="floating-badge badge-react"
          animate={{ y: [0, 15, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Atom size={23} />
          React.js
        </motion.div>

        {/* SPRING BOOT BADGE */}

        <motion.div
          className="floating-badge badge-spring"
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Leaf size={23} />
          Spring Boot
        </motion.div>

      </div>

    </section>
  );
}

export default Hero;
