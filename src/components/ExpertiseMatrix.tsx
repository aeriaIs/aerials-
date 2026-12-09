"use client";

import { AppWindow, Blocks, Layers3, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const areas = [
  { title: "Frontend & SSR", icon: AppWindow, stack: "Next.js · React · TypeScript", details: "Performance Optimization · SEO · Web Vitals" },
  { title: "Cross-Platform Mobile", icon: Smartphone, stack: "React Native · Native Modules", details: "Smooth 60fps Gestures · App Store / Play Store Deployment" },
  { title: "Desktop Applications", icon: Blocks, stack: "Electron.js · IPC Architecture", details: "OS-level Integration · Offline-First Workflows" },
  { title: "Fullstack Delivery", icon: Layers3, stack: "JavaScript · TypeScript · APIs", details: "Product thinking from interface architecture through production delivery." },
];

export default function ExpertiseMatrix() {
  return <section id="expertise" className="section-frame expertise" aria-labelledby="expertise-title"><div className="section-kicker"><span>03</span> Expertise</div><div className="showcase-heading"><div><p className="eyebrow">Production capabilities</p><h2 id="expertise-title" className="section-title">Depth across <em>platforms.</em></h2></div></div><motion.div className="expertise-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>{areas.map(({ title, icon: Icon, stack, details }, index) => <motion.article variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="expertise-card" key={title}><div className="expertise-card-top"><span>0{index + 1}</span><Icon size={21} aria-hidden="true" /></div><h3>{title}</h3><p className="expertise-stack">{stack}</p><p>{details}</p></motion.article>)}</motion.div></section>;
}
