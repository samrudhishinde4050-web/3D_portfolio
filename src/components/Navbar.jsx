
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let current = "#home";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
          current = `#${section.id}`;
        }
      });

      setActiveLink(current);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLinkClick = (href) => {
    setActiveLink(href);
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
    >

      <a
        href="#home"
        className="nav-logo"
        onClick={() => handleLinkClick("#home")}
      >
        Samrudhi<span>.</span>
      </a>

      <div className="nav-links">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={activeLink === link.href ? "active" : ""}
            onClick={() => handleLinkClick(link.href)}
          >
            {link.name}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="nav-button"
        onClick={() => handleLinkClick("#contact")}
      >
        Let's Talk
        <ArrowUpRight size={17} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        {isOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-nav-links"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={activeLink === link.href ? "active" : ""}
                onClick={() => handleLinkClick(link.href)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

    </motion.nav>
  );
}

export default Navbar;
