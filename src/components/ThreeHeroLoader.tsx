"use client";
import dynamic from "next/dynamic";

const ThreeHeroScene = dynamic(() => import("./ThreeHeroScene"), {
  ssr: false,
  loading: () => <div className="hero-visual-fallback" aria-hidden="true" />,
});

export default function ThreeHeroLoader() {
  return <ThreeHeroScene />;
}
