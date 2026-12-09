"use client";

import { Check, Copy, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const email = "yalfantyo@gmail.com";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = `mailto:${email}`; }
  }
  return <footer id="contact" className="section-frame contact-footer"><div className="section-kicker"><span>05</span> Contact</div><motion.div className="contact-content" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.6 }}><div><p className="eyebrow">Have a product to build?</p><h2 className="section-title">Let&apos;s make it <em>work.</em></h2></div><motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} className="email-copy" type="button" onClick={copyEmail}><Mail size={18} /><span>{email}</span>{copied ? <Check size={17} /> : <Copy size={16} />}<span className="copy-status" aria-live="polite">{copied ? "Copied to clipboard" : "Copy email"}</span></motion.button></motion.div><div className="contact-bottom"><span>Yudho Alfantyo · Senior Frontend &amp; Cross-Platform Developer</span><div className="social-links"><a href="https://github.com/aeriaIs" aria-label="GitHub">GitHub ↗</a><a href="https://linkedin.com/in/yudho-alfantyo" aria-label="LinkedIn">LinkedIn ↗</a></div></div></footer>;
}
