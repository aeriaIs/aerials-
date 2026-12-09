"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_DETAIL_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/projects";
import ScrollSpawn from "@/components/ScrollSpawn";

export default function PortfolioShowcase() {
  const [category, setCategory] = useState<PortfolioCategory>(PORTFOLIO_CATEGORIES[0]);
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  
  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selected]);
  const visible = PORTFOLIO_DETAIL_PROJECTS.filter(
    (project) => category.value === "All" || project.category.value === category.value,
  );
  return (
    <section id="work" className="section-frame showcase" aria-labelledby="work-title">
      <div className="section-kicker">
        <span>02</span> Selected Work
      </div>
      <div className="showcase-heading">
        <div>
          <p className="eyebrow">Selected projects</p>
          <h2 id="work-title" className="section-title">
            Work built to <em>ship.</em>
          </h2>
        </div>
        <p className="showcase-intro">A selection of products across web, mobile, and desktop.</p>
      </div>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {PORTFOLIO_CATEGORIES.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={category.value === item.value}
            className={`filter-button ${category.value === item.value ? "active" : ""}`}
            onClick={() => setCategory(item)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <ScrollSpawn className="project-grid">
        <motion.div layout className="project-grid">
          {visible.map((project) => (
            <motion.button
              layout
              key={project.slug}
              className="project-card"
              onClick={() => setSelected(project)}
              aria-label={`View case study: ${project.title}`}
            >
              <span className="project-art">
                <Image
                  src={project.cover}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </span>
              <span className="project-meta">
                <span>{project.category.title}</span>
                <span>Case study</span>
              </span>
              <span className="project-title">
                {project.title}
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
              <span className="project-tagline">{project.summary ?? project.description}</span>
            </motion.button>
          ))}
        </motion.div>
      </ScrollSpawn>
      <AnimatePresence>
        {selected && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <motion.aside
              className="case-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
            >
              <button className="drawer-close" onClick={() => setSelected(null)} aria-label="Close case study">
                <X size={20} />
              </button>
              <p className="eyebrow">{selected.category.title}</p>
              <h3 id="case-title">{selected.title}</h3>
              {selected.summary && <p className="drawer-tagline">{selected.summary}</p>}
              <p className="drawer-summary">{selected.description}</p>
              {selected.link && (
                <a className="drawer-project-link" href={selected.link} target="_blank" rel="noreferrer">
                  Visit project <ArrowUpRight size={16} />
                </a>
              )}
              <div className="case-gallery">
                {selected.gallery?.map((screen, index) => (
                  <Image
                    key={screen.src}
                    src={screen.src}
                    alt={`${selected.title} project screen ${index + 1}`}
                    width={screen.width}
                    height={screen.height}
                    sizes="(max-width: 600px) 100vw, 560px"
                  />
                ))}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
