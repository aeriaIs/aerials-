"use client";

import { motion } from "framer-motion";

type WordRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  inView?: boolean;
};

export default function WordReveal({ text, className, delay = 0, inView = false }: WordRevealProps) {
  const words = text.trim().split(/\s+/);
  const hidden = { opacity: 0, y: "0.7em", rotateX: -70 };
  const visible = { opacity: 1, y: 0, rotateX: 0 };

  return (
    <span className={`word-reveal ${className ?? ""}`} aria-label={text}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="word-reveal-word"
          aria-hidden="true"
          initial={hidden}
          {...(inView
            ? { whileInView: visible, viewport: { once: true, amount: 0.5 } }
            : { animate: visible })}
          transition={{ duration: 0.62, delay: delay + index * 0.055, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}{index < words.length - 1 ? "\u200a" : ""}
        </motion.span>
      ))}
    </span>
  );
}
