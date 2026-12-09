export interface PortfolioCategory {
  title: string;
  value: string;
}

export interface PortfolioScreen {
  src: string;
  /**
   * Real intrinsic size of the file. The gallery is a masonry wall, so screens
   * keep their own aspect ratio instead of being cropped into a shared box —
   * which means next/image needs these to reserve the right space.
   */
  width: number;
  height: number;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  /** One-line blurb for the compact cards on the home page. */
  summary?: string;
  cover: string;
  /** Live site, opened in a new tab. Omitted when there is nothing public to link to. */
  link?: string;
  /** Ordered case-study screens. Absent means the card has no detail page. */
  gallery?: PortfolioScreen[];
}

export const ALL: PortfolioCategory = { title: "All", value: "All" };
const COMPANY_PROFILE: PortfolioCategory = {
  title: "Company Profile",
  value: "company-profile",
};
const MOBILE_APP: PortfolioCategory = {
  title: "Mobile App",
  value: "mobile-app",
};
const WEB_APP: PortfolioCategory = { title: "Web App", value: "web-app" };
const E_COMMERCE: PortfolioCategory = {
  title: "E-Commerce",
  value: "e-commerce",
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  ALL,
  COMPANY_PROFILE,
  MOBILE_APP,
  WEB_APP,
  E_COMMERCE,
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "kencono-wungu",
    title: "Kencono Wungu",
    category: COMPANY_PROFILE,
    description:
      "Kencono Wungu is a website that provides information about the history of the Kencono Wungu kingdom in Indonesia.",
    summary: "Company profile website",
    cover: "/portfolio/kewu.jpg",
    link: "https://www.buskenconowungu.com/",
  },
  {
    slug: "hexa-pro",
    title: "Hexa Pro",
    category: MOBILE_APP,
    description:
      "Hexa Pro is a website that provides information about the Hexa Pro company in Indonesia.",
    summary: "Cross-platform mobile app",
    cover: "/portfolio/hexa-pro.jpg",
  },
  {
    slug: "ceetag-pos",
    title: "Ceetag - Point of Sales",
    category: WEB_APP,
    description:
      "Ceetag is a point of sales system that efficiently manages multi outlet, sales, transactions, and inventory.",
    summary: "Multi-outlet POS for F&B",
    cover: "/portfolio/ceetag-pos/01.png",
    // link: "https://ceetag.com",
    gallery: [
      { src: "/portfolio/ceetag-pos/01.png", width: 1920, height: 1080 },
      { src: "/portfolio/ceetag-pos/02.png", width: 1920, height: 1280 },
      { src: "/portfolio/ceetag-pos/03.png", width: 1920, height: 1080 },
      { src: "/portfolio/ceetag-pos/04.png", width: 1920, height: 1080 },
      { src: "/portfolio/ceetag-pos/05.png", width: 1920, height: 1080 },
      { src: "/portfolio/ceetag-pos/06.png", width: 1920, height: 1080 },
      { src: "/portfolio/ceetag-pos/07.png", width: 1920, height: 1080 },
      { src: "/portfolio/ceetag-pos/08.png", width: 1920, height: 1080 },
    ],
  },
  {
    slug: "terra-cotta",
    title: "Terra Cotta",
    category: E_COMMERCE,
    description:
      "A B2C e-commerce platform for perfume, built around the storytelling side of fragrance. The work runs the full UX/UI process, from information architecture and user flow through wireframing to high-fidelity interface design.",
    summary: "Perfume e-commerce platform",
    cover: "/portfolio/terra-cotta-b2c-e-commerce/01.png",
    // link: "https://terracottavip.com",
    gallery: [
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/01.png",
        width: 2160,
        height: 1560,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/02.png",
        width: 2160,
        height: 1221,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/03.png",
        width: 2160,
        height: 1263,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/04.png",
        width: 2160,
        height: 1221,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/05.png",
        width: 2160,
        height: 1215,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/06.png",
        width: 2160,
        height: 1280,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/07.png",
        width: 1600,
        height: 1200,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/08.png",
        width: 1600,
        height: 1200,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/09.png",
        width: 1600,
        height: 1200,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/10.png",
        width: 2160,
        height: 2104,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/11.png",
        width: 2160,
        height: 1543,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/12.png",
        width: 2160,
        height: 1600,
      },
      {
        src: "/portfolio/terra-cotta-b2c-e-commerce/13.png",
        width: 1600,
        height: 1200,
      },
    ],
  },
  {
    slug: "ultra-kit-ai",
    title: "Ultra Kit AI",
    category: WEB_APP,
    description:
      "A design system and the AI assistant it powers. Ships a full type scale in Plus Jakarta Sans, a ten-step colour system across seven hues, and a component library of 20+ pieces that the Uka chat interface is built from.",
    summary: "Design system + AI assistant",
    cover: "/portfolio/ultra-kit-ai/01.png",
    gallery: [
      { src: "/portfolio/ultra-kit-ai/01.png", width: 2160, height: 1280 },
      { src: "/portfolio/ultra-kit-ai/02.png", width: 2160, height: 1920 },
      { src: "/portfolio/ultra-kit-ai/03.png", width: 2160, height: 1280 },
      { src: "/portfolio/ultra-kit-ai/04.png", width: 2160, height: 1280 },
      { src: "/portfolio/ultra-kit-ai/05.png", width: 2160, height: 1778 },
      { src: "/portfolio/ultra-kit-ai/06.png", width: 2160, height: 1778 },
      { src: "/portfolio/ultra-kit-ai/07.png", width: 2160, height: 960 },
      { src: "/portfolio/ultra-kit-ai/08.png", width: 2160, height: 1280 },
      { src: "/portfolio/ultra-kit-ai/09.png", width: 2160, height: 1280 },
      { src: "/portfolio/ultra-kit-ai/10.png", width: 2160, height: 1280 },
      { src: "/portfolio/ultra-kit-ai/11.png", width: 2160, height: 1280 },
      { src: "/portfolio/ultra-kit-ai/12.png", width: 2160, height: 1280 },
    ],
  },
];

export const getProjectBySlug = (slug: string) =>
  PORTFOLIO_PROJECTS.find((project) => project.slug === slug);

/** The projects that have a case-study page — the home page shows only these. */
export const PORTFOLIO_DETAIL_PROJECTS = PORTFOLIO_PROJECTS.filter(
  (project) => project.gallery,
);
