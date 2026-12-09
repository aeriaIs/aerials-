"use client";

import { motion, type MotionProps } from "framer-motion";
import type { ReactNode } from "react";

type ScrollSpawnProps = MotionProps & {
  children: ReactNode;
  className?: string;
};

export default function ScrollSpawn({ children, className, ...props }: ScrollSpawnProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
