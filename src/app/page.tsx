import { ArrowUpRight, Check, Code2, Layers3, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import ThreeHero from "@/components/ThreeHeroLoader";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import ExpertiseMatrix from "@/components/ExpertiseMatrix";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ContactFooter from "@/components/ContactFooter";
import GsapTransitions from "@/components/GsapTransitions";
import WordReveal from "@/components/WordReveal";

const capabilities = ["TypeScript", "React", "Next.js", "React Native", "Electron.js"];

export default function Home() {
  return (
    <div className="site-shell">
      <GsapTransitions>
        <Navigation />
        <main>
          <section id="hero" className="hero-section" aria-labelledby="hero-title">
            <div className="hero-glow" aria-hidden="true" />
            <div className="content-grid hero-grid">
              <div className="hero-copy">
                <p className="eyebrow reveal reveal-delay-1">
                  <span className="availability-dot" aria-hidden="true" />
                  Open to Senior Frontend &amp; Cross-Platform Developer Roles
                </p>
                <h1 id="hero-title" className="hero-title reveal reveal-delay-2">
                  <WordReveal text="Engineering High-Performance" delay={0.22} />{" "}
                  <WordReveal text="Web, Mobile," className="hero-accent" delay={0.34} />{" "}
                  <WordReveal text="and Desktop Applications." delay={0.46} />
                </h1>
                <p className="hero-description reveal reveal-delay-3">
                  <WordReveal
                    text="Frontend & Cross-Platform Specialist with 5 years of experience turning complex product requirements into fast, type-safe interfaces using TypeScript, React, Next.js, React Native, and Electron.js."
                    delay={0.52}
                  />
                </p>
                <div className="hero-actions reveal reveal-delay-4">
                  <a className="button button-primary" href="#work">
                    View Selected Work <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                  <a className="button button-secondary" href="#contact">
                    Get in Touch
                  </a>
                </div>
              </div>
              <div className="hero-visual-wrap reveal reveal-delay-3">
                <ThreeHero />
                <div className="visual-caption" aria-hidden="true">
                  <span>Cross-platform systems</span>
                  <span className="visual-line" />
                  <span>01 / 05</span>
                </div>
              </div>
            </div>
            <div className="scroll-cue" aria-hidden="true">
              <span />
              Scroll to explore
            </div>
          </section>
          <section id="about" className="bio-section section-frame" aria-labelledby="about-title">
            <div className="section-kicker">
              <span>01</span> About
            </div>
            <div className="bio-grid">
              <div>
                <p className="eyebrow">Senior Frontend &amp; Cross-Platform Developer</p>
                <h2 id="about-title" className="section-title">
                  <WordReveal text="Building products that feel inevitable." inView />
                </h2>
              </div>
              <div className="bio-copy">
                <p>
                  Frontend &amp; Cross-Platform Specialist with 5 years of experience turning complex product requirements
                  into fast, type-safe interfaces using TypeScript, React, Next.js, React Native, and Electron.js.
                </p>
                <div className="capability-list" aria-label="Core technologies">
                  {capabilities.map((capability) => (
                    <span key={capability} className="capability-pill">
                      <Check size={13} aria-hidden="true" />
                      {capability}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="bio-metrics" aria-label="Developer focus">
              <div className="metric-card">
                <Code2 size={20} aria-hidden="true" />
                <span className="metric-value">05</span>
                <span className="metric-label">Years of experience</span>
              </div>
              <div className="metric-card">
                <Layers3 size={20} aria-hidden="true" />
                <span className="metric-value">03</span>
                <span className="metric-label">Product platforms</span>
              </div>
              <div className="metric-card">
                <Sparkles size={20} aria-hidden="true" />
                <span className="metric-value">∞</span>
                <span className="metric-label">Curiosity in motion</span>
              </div>
            </div>
          </section>
          <PortfolioShowcase />
          <ExpertiseMatrix />
          <ExperienceTimeline />
          <ContactFooter />
        </main>
      </GsapTransitions>
    </div>
  );
}
