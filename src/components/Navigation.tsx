"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

const links = [
  ["Work", "#work"],
  ["Expertise", "#expertise"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
] as const;

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <motion.a whileHover={{ y: -1 }} className="brand" href="#hero" aria-label="Yudho Alfantyo home">
          YUDHO AERIALS
        </motion.a>
        <motion.div
          id="primary-links"
          className={`nav-links ${isOpen ? "is-open" : ""}`}
          initial={false}
          animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {links.map(([label, href], index) => (
            <motion.a
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: isOpen ? index * 0.035 : 0 }}
            >
              {label}
            </motion.a>
          ))}
          <motion.a whileHover={{ y: -2 }} className="nav-cv" href="/resume.pdf">
            Download CV
          </motion.a>
        </motion.div>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-links"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
    </header>
  );
}
