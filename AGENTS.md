<!-- BEGIN:nextjs-agent-rules -->

# Role & Primary Objective
Act as a Principal Frontend Engineer and UI/UX Design Director. Build a modern, minimalist, and elegant developer portfolio web application that positions me as an **Expert Web & Cross-Platform Developer** with **5 years of professional experience** specializing in **JavaScript, TypeScript, React, React Native, Next.js, and Electron.js**.

**Primary Conversion Goal:** Optimize the entire user journey for **HR Recruiters, Talent Acquisition, and Engineering Managers**. Within 10 seconds of landing, a recruiter must clearly understand my seniority, cross-platform mastery (Web, Mobile, Desktop), architectural depth, and shipped project impact—making it effortless to shortlist and contact me.

---

# Tech Stack & Engineering Standards
- **Framework:** Next.js (App Router) with React and strict **TypeScript** (`strict: true`).
- **Styling:** **Tailwind CSS** configured with semantic CSS variables/design tokens for consistent color grading and spacing.
- **3D & Interactive Visuals:** **Three.js** (vanilla Three.js or `@react-three/fiber` + `@react-three/drei`) rendered inside a dynamically imported (`ssr: false`) client component.
  - *Performance Guardrail:* Cap device pixel ratio (`Math.min(window.devicePixelRatio, 2)`), pause animation loop when off-screen via `IntersectionObserver`, and ensure Three.js never blocks First Contentful Paint (FCP) or causes scroll jank.
- **Motion & Transitions:** Smooth, hardware-accelerated animations (`transform` and `opacity` only) using Framer Motion or CSS transitions, with full support for `prefers-reduced-motion`.

---

# Portfolio Data Ingestion (`https://www.yatech.id/en/portfolio`)
1. Fetch and inspect the content from **`https://www.yatech.id/en/portfolio`**.
2. Extract all listed projects, including titles, descriptions, categories/platforms, tech stacks, roles, visual assets/links, and key outcomes.
3. Structure the extracted data into a strictly typed dataset (`src/data/projects.ts`) using this schema:
   - `id`, `slug`, `title`, `tagline`, `summary`
   - `platform`: `"Web" | "Mobile" | "Desktop" | "Fullstack"`
   - `techStack`: string[] (highlighting JS, TS, React, React Native, Next.js, Electron.js, etc.)
   - `role`, `year`, `highlights` (bullet points of technical/business impact)
   - `liveUrl`, `repoUrl`, `thumbnail`
4. *Fallback Rule:* If automated network fetching is restricted in the environment, scaffold `src/data/projects.ts` with clean typed placeholders and clearly notify me where to paste the exported content.

---

# Aesthetic Direction, Color Grading & Motion System
- **Visual Theme:** "Editorial Quiet Luxury" — clean grid alignment, generous negative space, crisp typography, and subtle depth without visual clutter.
- **Color Grading Palette (Dark-First with Refined Contrast):**
  - **Primary Canvas:** Deep Obsidian (`#09090B`) with subtle ambient radial gradients.
  - **Elevated Surfaces / Cards:** Charcoal Glass (`#121216`) with hairline borders (`1px solid rgba(255, 255, 255, 0.08)`) and soft hover illumination (`rgba(255, 255, 255, 0.16)`).
  - **Primary Text:** Crisp Off-White (`#F4F4F5`) for high readability.
  - **Secondary Text:** Muted Cool Slate (`#A1A1AA`).
  - **Accent Color Grading:** Refined Indigo-to-Cyan or Champagne-Gold subtle gradient (`#6366F1` -> `#38BDF8`) used sparingly for active indicators, interactive 3D lighting, and primary CTAs.
- **Typography:** Clean geometric sans-serif (e.g., `Plus Jakarta Sans` or `Inter`) paired with a crisp monospace font (`JetBrains Mono`) for tech stack tags, metrics, and code-related metadata.
- **Animations & Transitions:**
  - Staggered hero entrance and smooth scroll-triggered section reveals.
  - Shared-element or smooth fade/scale transitions when filtering portfolio categories or opening a project detail drawer/page.
  - Subtle cursor-reactive parallax/rotation on the Three.js centerpiece.

---

# Information Architecture & HR-Focused UX
1. **Minimalist, Accessible Navigation:**
   - Floating/sticky glassmorphic top bar with max 4 anchor links (`Work`, `Expertise`, `Experience`, `Contact`) + a high-contrast **`Download CV`** button.
   - Fully keyboard-navigable (`focus-visible` states, ARIA labels) and clean mobile menu drawer.
2. **Hero Section (The 10-Second Pitch):**
   - Availability badge (e.g., *"Open to Senior Frontend / Fullstack / React Native Roles"*).
   - Clear headline highlighting **5+ Years of Experience** building production Web, Mobile, and Desktop apps.
   - Interactive, understated **Three.js** visual (e.g., an abstract floating glass/wireframe geometric mesh or particle field synced with the color grading) positioned to complement—never obscure—the typography.
   - Primary CTA (`Explore Selected Work`) + Secondary CTA (`Schedule / Contact`).
3. **Detailed Portfolio Showcase (Core Section):**
   - Instant platform filter tabs: **`All`**, **`Web (Next.js / React)`**, **`Mobile (React Native)`**, **`Desktop (Electron.js)`**.
   - High-clarity project cards showing preview visual, title, concise value proposition, platform badge, and core tech stack pills.
   - **Interactive Case Study View (Slide-over Drawer or Dedicated Route `/work/[slug]`):** Clicking any project reveals full architectural details, problem-to-solution breakdown, key technical challenges solved, tech stack, and live/demo links.
4. **Core Expertise Matrix (5 Years Stack Breakdown):**
   - Structured bento grid showcasing real-world production capabilities (avoid generic percentage bars):
     - **Frontend & SSR:** Next.js, React, TypeScript, Performance Optimization, SEO, Web Vitals.
     - **Cross-Platform Mobile:** React Native, Native Modules, Smooth 60fps Gestures, App Store / Play Store Deployment.
     - **Desktop Applications:** Electron.js, IPC Architecture, OS-level Integration, Offline-First Workflows.
5. **Experience & Recruiter Fast-Track Footer:**
   - Concise career timeline emphasizing 5 years of progressive delivery.
   - Direct contact section with one-click email copy (with toast feedback), LinkedIn, GitHub, and resume download.

---

# Execution Workflow for Harness
1. **Initialize & Audit:** Set up project structure, Tailwind semantic color tokens, fonts, and strict TypeScript config.
2. **Data Layer:** Scrape/extract `https://www.yatech.id/en/portfolio` and populate `src/data/projects.ts`.
3. **Core UI & Navigation:** Build the responsive layout, accessible navbar, Hero section, and Expertise bento grid.
4. **Three.js Integration:** Implement the lightweight, GPU-friendly Three.js hero visual with proper cleanup on unmount and `prefers-reduced-motion` fallback.
5. **Portfolio & Case Study Views:** Implement category filtering, smooth layout transitions, and detailed project modals/pages.
6. **Verification:** Run `npm run build` / `tsc --noEmit` to ensure zero TypeScript or hydration errors, verify responsive breakpoints (mobile, tablet, desktop), and confirm smooth 60fps animations.

<!-- END:nextjs-agent-rules -->
