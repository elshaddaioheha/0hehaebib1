import type {
  ExperienceItem,
  ExpertiseItem,
  GalleryItem,
  ProjectItem,
  SocialLink,
} from "../types";

export const navItems = [
  "About",
  "Skills",
  "Expertise",
  "Experience",
  "Works",
  "FAQ",
  "Contact",
] as const;

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/elshaddaioheha" },
  { label: "Email", href: "mailto:info@ohehaebibi.dev" },
  { label: "Twitter", href: "https://x.com/0hehaebib1" },
  { label: "Instagram", href: "https://instagram.com/0hehaebib1" },
];

export const skillCategories = [
  {
    category: "Frontend",
    skills: ["TypeScript", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "TanStack Query", "Figma"],
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Express.js", "Fastify", "FastAPI", "Django", "Cloudflare Workers", "REST APIs", "Zod"],
  },
  {
    category: "Mobile",
    skills: ["React Native"],
  },
  {
    category: "Data & Queues",
    skills: ["PostgreSQL", "MongoDB", "Supabase", "Firebase", "Redis", "BullMQ", "AWS"],
  },
  {
    category: "DevOps & Testing",
    skills: ["Docker", "Vercel", "GitHub Actions", "Vitest", "Linux (Ubuntu, Debian)"],
  },
  {
    category: "Currently learning",
    skills: ["Go (distributed systems)", "Site Reliability Engineering", "Cloud infrastructure"],
  },
] as const;

export const expertiseItems: ExpertiseItem[] = [
  {
    title: "Website Development",
    desc: "Building fast, mobile-first websites and web apps for businesses, startups and personal brands, from landing pages to full platforms, with SEO, analytics and contact forms set up from day one.",
  },
  {
    title: "Website Revamp & Redesign",
    desc: "Revamping outdated or slow websites: a modern redesign, faster load times, better Core Web Vitals and search rankings, and a migration to React or Next.js without losing existing content or traffic.",
  },
  {
    title: "Full-Stack Web Engineering",
    desc: "Building end-to-end products in TypeScript: React and Next.js frontends styled with Tailwind CSS, backed by Node.js APIs on Express or Fastify, with background workers and queues where the work needs them.",
  },
  {
    title: "UI Design & Figma Integration",
    desc: "Translating high-fidelity Figma mockups into pixel-perfect, responsive React interfaces with clean layout semantics and micro-interactions.",
  },
  {
    title: "Database Architecture",
    desc: "Designing and optimizing data storage systems across Supabase, Firebase, and MongoDB, ensuring robust data integrity and efficient queries.",
  },
  {
    title: "Mobile App Development",
    desc: "Building cross-platform iOS and Android apps with React Native, sharing types, validation and API clients with the web app so both stay in step.",
  },
  {
    title: "Containerization & DevOps",
    desc: "Implementing Docker containerization to standardize local development and build predictable, environment-agnostic CI/CD pipelines.",
  },
  {
    title: "API Design & Performance",
    desc: "Engineering RESTful and real-time APIs with Express, integrating third-party services and optimizing security, logging, and data flows.",
  },
  {
    title: "Sound Design",
    desc: "Applying technical audio engineering skills to create immersive soundscapes and ambient tracks using FL Studio.",
  },
];

/**
 * Side services kept off the visible services list on purpose. They appear on the page only in a
 * single FAQ answer, and reach search engines and AI tools through the JSON-LD offers and llms.txt.
 */
export const secondaryServices: ExpertiseItem[] = [
  {
    title: "Ghostwriting & Technical Content",
    desc: "Ghostwritten blog posts, website copy, case studies, documentation and LinkedIn articles, written by an engineer so the technical details are accurate and the voice is yours.",
  },
  {
    title: "Academic Writing & Editing",
    desc: "Academic writing and editing for researchers, lecturers and professionals: journal articles, conference papers, grant proposals, literature reviews, proofreading and referencing.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Exergy Intelligence",
    role: "Founder & Lead Engineer",
    period: "Sep 2026 - Present",
    location: "Lagos, Nigeria",
    desc: "Building a cost intelligence platform for Nigerian fleets and importers: fuel benchmarks by state, corridor trip costing and landed cost. In active development.",
    highlights: [
      "Designed a TypeScript monorepo: a Next.js web app, a Fastify REST API with OpenAPI docs, and BullMQ workers on Redis, sharing types and Zod validation.",
      "Every figure is labelled observed, estimated or forecast, with a confidence score, so users know how far to trust it.",
      "Multi-tenant data layer with organisation isolation and role-based access for owners, fleet managers, procurement and analysts.",
    ],
  },
  {
    company: "Bolojar Technologies",
    role: "Software Engineer (Full-time)",
    period: "Apr 2026 - Nov 2026",
    location: "Lagos, Nigeria",
    desc: "Built full-stack client applications with React and Node.js/Express, backed by MongoDB, Supabase and Firebase.",
    highlights: [
      "Built client applications with React, backed by Node.js and Express services.",
      "Configured MongoDB, Supabase and Firebase and used Docker for local and deployment environments.",
      "Shipped a client product that reached 40,000 visitors in under 3 months.",
    ],
  },
  {
    company: "AZ-Genes (Biotech Startup)",
    role: "Backend Developer (Part-time)",
    period: "Oct 2024 - Mar 2026",
    location: "Málaga, Spain (Remote)",
    desc: "Built containerized Node.js backend services and offline QA tools for regulated biotech workflows.",
    highlights: [
      "Containerized Node.js services for regulated biotech workflows and hardened authentication and logging.",
      "Improved database retrieval performance by about 40% through query optimization.",
      "Built mock servers so offline QA could continue when partner APIs were unavailable.",
    ],
  },
  {
    company: "The Oloja Foundation (Non-Profit)",
    role: "Contract Developer (Full-Stack)",
    period: "Nov 2025 - Jan 2026",
    location: "Remote",
    desc: "Delivered the official Next.js platform with recurring donations and media optimized for low-bandwidth users.",
    highlights: [
      "Delivered the official Next.js platform with Paystack recurring donations and campaign pages for donor and partner reporting.",
      "Used edge rendering and compressed media for constrained mobile connections, reaching a 90+ Lighthouse score.",
    ],
  },
  {
    company: "0to1 Dev Solutions",
    role: "Freelance Full-Stack Developer",
    period: "2022 - Present",
    location: "Remote",
    desc: "My own studio: scoping, pricing and delivering websites and web apps for small businesses.",
    highlights: [
      "Scope, price and deliver websites and web apps for small businesses under my own studio, 0to1 Dev Solutions.",
      "Shipped marketplaces, payment flows and AI text-processing apps for clients and my own products with React, Next.js, Node.js and Flask.",
      "Design REST APIs and database schemas, integrate third-party services and deploy with Docker.",
    ],
  },
  {
    company: "Haven of Hope",
    role: "IT Administrator (Full-time)",
    period: "Feb 2022 - Jul 2023",
    location: "Jos, Nigeria",
    desc: "Ran IT for a campus of schools and a hospital while building my computer science foundations.",
    highlights: [
      "Installed and maintained Windows, Ubuntu and Debian machines and fixed staff hardware and software faults.",
      "Maintained student and staff databases and compiled examination results.",
      "Organized financial and pharmacy records so staff could find and update them faster.",
      "Built computer science and data structures & algorithms foundations in parallel through edX (Harvard CS50) and Kaggle.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    year: "2026",
    title: "Diamond Girl",
    desc: "Edge API connecting point-of-sale checkouts, online orders and inventory across platforms.",
    featured: true,
    category: "backend",
    link: "https://diamond-girl-api.diamondgirl.workers.dev/",
    techStack: ["TypeScript", "Cloudflare Workers", "REST", "Webhooks"],
    achievements: [
      "Normalizes checkout and webhook events from physical and online sales channels.",
      "Processes orders idempotently and synchronizes stock and fulfillment across platforms.",
    ],
    caseStudy: {
      slug: "diamond-girl-pos",
      title: "Multi-platform POS integration",
      intro: "An edge-deployed API that brings physical and online sales channels together.",
      problem: "Merchants using terminals and online storefronts need a consistent view of orders and inventory. Duplicate events and fragmented reconciliation can lead to stock discrepancies across channels.",
      approach: "A TypeScript API on Cloudflare Workers receives and normalizes checkout and webhook events. Idempotent order processing handles retries, and catalog synchronization shares inventory updates across platforms.",
      outcome: "One shared API gives teams a consistent view of in-store and online inventory and fulfillment.",
      liveLabel: "Visit live API",
    },
  },
  {
    year: "2026",
    title: "Exergy Intelligence (in progress)",
    desc: "My startup: cost intelligence for moving goods in volatile markets. Diesel benchmarks by state, corridor trip costing and landed cost for Nigerian fleets and importers, tracking currency, fuel and freight volatility.",
    featured: true,
    category: "fullstack",
    link: "https://exergyintelligence.tech",
    techStack: ["Next.js", "TypeScript", "Tailwind", "Fastify", "MongoDB", "Redis", "BullMQ", "Docker"],
    achievements: [
      "Prices a corridor trip such as Lagos to Kano leg by leg at the state where the truck refuels, then adds driver, toll and maintenance costs.",
      "Breaks landed cost into components and models how naira, diesel and freight moves change duty, VAT and margin.",
      "API first: a documented REST API powers the app, so corridor and landed costs can flow straight into an ERP or TMS.",
    ],
    media: { src: "/exergy.webp", alt: "Exergy Intelligence landing page", width: 1200, height: 630 },
    caseStudy: {
      slug: "exergy-intelligence",
      title: "Freight and landed-cost intelligence",
      intro: "A platform in development for Nigerian fleets and importers planning shipments in volatile markets.",
      problem: "Fleet operators and importers need to account for changing fuel, toll, exchange-rate, duty and tax costs across a journey.",
      approach: "A Next.js application and documented Fastify API share schemas with background workers backed by Redis and BullMQ. The corridor model prices fuel by refueling state and adds driver, toll and maintenance costs.",
      outcome: "The platform is designed to show how diesel, freight and exchange rates affect landed cost and margin. Each figure is labelled as observed, estimated or forecast and carries a confidence score.",
      liveLabel: "Visit Exergy Intelligence",
    },
  },
  {
    year: "2026",
    title: "distriQ (Distributed Job Queue)",
    desc: "A production-grade, Redis-backed distributed job queue for Node.js and TypeScript modeled after RabbitMQ, designed for linearizable state transitions, at-least-once delivery, and worker pool scaling.",
    featured: true,
    category: "backend",
    link: "https://github.com/elshaddaioheha/distriQ",
    repo: "https://github.com/elshaddaioheha/distriQ",
    techStack: ["TypeScript", "Node.js", "Redis", "Lua Scripts", "Docker"],
    achievements: [
      "Ensures atomic job scheduling and state transition linearizability using transactional Lua scripts inside Redis ZSETs.",
      "Implements a multi-worker pool with active heartbeat monitoring, auto-recovery for crashed workers, and rate limiting.",
      "Supports delayed jobs, priority queuing, deduplication, and a capped dead-letter queue (DLQ) for failed runs.",
    ],
  },
  {
    year: "2026",
    title: "Diamond Dreams Group",
    desc: "A comprehensive digital ecosystem for event services and business training, integrating the TEBI LMS platform to deliver seamless course delivery and community engagement.",
    featured: true,
    category: "fullstack",
    link: "https://diamonddreamsgroup.com",
    techStack: ["Next.js", "TypeScript", "Tailwind", "Redis", "Node.js", "Vercel"],
    achievements: [
      "Architected a unified digital platform for event management and business learning, scaling user engagement and course access.",
      "Integrated TEBI LMS with Redis-backed session caching to handle concurrent learners and ensure sub-second response times.",
      "Configured adaptive video encoding for low-data networks, allowing smooth media playback across various user connections.",
    ],
    media: { src: "/tebi.webp", alt: "Diamond Dreams Group homepage", width: 1280, height: 628 },
  },
  {
    year: "2025",
    title: "Enterprise Node.js Template",
    desc: "An enterprise layered API boilerplate in JavaScript/Node.js, forked and extended to demonstrate clean architecture, type-safe validations, and comprehensive error containment.",
    category: "backend",
    link: "https://github.com/elshaddaioheha/node-template-oheha",
    repo: "https://github.com/elshaddaioheha/node-template-oheha",
    techStack: ["Node.js", "Express.js", "JavaScript", "VSL Validator", "Architecture"],
    achievements: [
      "Extended a layered REST architecture (Controller-Service-Repository), decoupling HTTP routing logic from business services.",
      "Constructed custom schema specs utilizing Validator Spec Language (VSL) to enforce strong typing and value normalization.",
      "Configured unified error handlers, winston logging telemetry, path aliases, and standard mock utilities.",
    ],
  },
  {
    year: "2025",
    title: "Swen-Autos",
    desc: "Automobile marketplace integrating blockchain-backed trust verification and broad payment gateways.",
    category: "fullstack",
    link: "https://swen-autos.vercel.app",
    techStack: ["Next.js", "TypeScript", "Tailwind", "Node.js", "Hedera SDK", "Vercel"],
    achievements: [
      "Hedera-backed listing validation to prevent counterfeits across buyers and sellers.",
      "Multi-rail checkout supports fiat and crypto flows with escrow-style safety.",
      "Optimized search and listing delivery for fast browsing on low-bandwidth devices.",
    ],
    media: { src: "/swen-autos.webp", alt: "Swen-Autos marketplace demo", width: 1280, height: 628 },
  },
  {
    year: "2025",
    title: "Agbejo",
    desc: "P2P escrow swap platform with secure smart contract validation and smooth onboarding.",
    category: "fullstack",
    link: "https://agbejo.vercel.app",
    techStack: ["Next.js", "TypeScript", "Tailwind", "Hardhat", "Solidity", "Node.js"],
    achievements: [
      "Smart contract logic that enforces escrowed swaps on-chain to reduce counterparty risk.",
      "Bridges Web2 auth into wallet flows so non-crypto users can complete swaps without friction.",
      "Swap flows tuned for low latency across multiple tokens.",
    ],
    media: { src: "/agebjo.webp", alt: "Agbejo swap flow", width: 1280, height: 729 },
  },
  {
    year: "2024",
    title: "Breezefee",
    desc: "Payment gateway for school fees with secure parent/school flows and production-grade concurrency.",
    category: "fullstack",
    link: "https://breezefee-32f69.web.app/",
    techStack: ["React", "TypeScript", "Tailwind", "Firebase", "Node.js"],
    achievements: [
      "Built for peak-term fee surges with responsive, queue-safe payment submission.",
      "Supports onboarded schools managing term/session fees and receipts in one place.",
      "Fast, low-friction checkout tuned for mobile parents and guardians.",
    ],
    media: { src: "/breezefee.webp", alt: "Breezefee payment flow", width: 1280, height: 728 },
  },
];

export const galleryItems: GalleryItem[] = [
  { name: "Exergy Intelligence", src: "/exergy.webp", alt: "Exergy Intelligence landing page", width: 1200, height: 630 },
  { name: "SwenAutos", src: "/gallery-swenautos.png", alt: "SwenAutos Platform", width: 1024, height: 573 },
  { name: "SwenAutos (demo)", src: "/swen-autos.webp", alt: "SwenAutos live demo", width: 1280, height: 628 },
  { name: "Agbejo", src: "/gallery-agbejo.png", alt: "Agbejo Escrow", width: 1024, height: 489 },
  { name: "Agbejo (demo)", src: "/agebjo.webp", alt: "Agbejo swap flow", width: 1280, height: 729 },
  { name: "Diamond Dreams Group", src: "/tebi.webp", alt: "Diamond Dreams Group", width: 1280, height: 628 },
  { name: "Breezefee", src: "/breezefee.webp", alt: "Breezefee payments", width: 1280, height: 728 },
  { name: "Oloja Foundation", src: "/gallery-oloja.png", alt: "Oloja Foundation", width: 1024, height: 477 },
  { name: "Ayan Collection", src: "/gallery-ayan.png", alt: "Ayan Collection", width: 1024, height: 473 },
];
