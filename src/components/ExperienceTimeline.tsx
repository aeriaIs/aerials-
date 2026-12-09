"use client";

import { motion } from "framer-motion";

const milestones = [
  { period: "5 years", title: "Progressive product delivery", detail: "Building and shipping production experiences across web, mobile, and desktop." },
  { period: "Across platforms", title: "Frontend & Cross-Platform Developer", detail: "TypeScript, React, Next.js, React Native, and Electron.js in production workflows." },
  { period: "From idea to release", title: "Architecture through launch", detail: "Turning complex product requirements into fast, type-safe interfaces." },
];

export default function ExperienceTimeline() {
  return <section id="experience" className="section-frame experience-section" aria-labelledby="experience-title"><div className="section-kicker"><span>04</span> Experience</div><div className="showcase-heading"><div><p className="eyebrow">Career timeline</p><h2 id="experience-title" className="section-title">Five years of <em>delivery.</em></h2></div></div><motion.ol className="timeline" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}>{milestones.map((item) => <motion.li variants={{ hidden: { opacity: 0, x: -18 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} key={item.period} className="timeline-item"><span className="timeline-period">{item.period}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div></motion.li>)}</motion.ol></section>;
}
