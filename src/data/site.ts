/**
 * Site-wide facts: identity, positioning copy and contact details.
 * The page, the crawler fallback baked into index.html, the JSON-LD, llms.txt and the sitemap
 * are all generated from this file and portfolioData.ts, so they can't drift apart.
 */

const siteUrl = "https://ohehaebibi.dev/";

export const site = {
  name: "Oheha Ebibi",
  url: siteUrl,
  jobTitle: "Full-Stack & Backend Software Engineer",
  // Search-result title: name first for brand searches, then the hiring intent (~60 chars).
  title: "Oheha Ebibi | Full-Stack & Backend Software Engineer",
  // Search-result snippet (~150 chars): what, for whom, and a call to action.
  description:
    "Full-stack and backend engineer building web products, edge APIs and distributed systems with TypeScript, Next.js and Node.js. Available for work.",
  tagline: "Full-Stack & Backend Software Engineer",
  email: "info@ohehaebibi.dev",
  country: "NG",
  locationLabel: "Remote",
  timezone: "WAT, UTC+1",
  image: new URL("profile.png", siteUrl).href,
  ogImage: new URL("og-image.png", siteUrl).href,
  socials: [
    { label: "GitHub", href: "https://github.com/elshaddaioheha" },
    { label: "LinkedIn", href: "https://linkedin.com/in/oheha-ebibi" },
    { label: "X (Twitter)", href: "https://x.com/0hehaebib1" },
    { label: "Instagram", href: "https://instagram.com/0hehaebib1" },
  ],
} as const;

export const about = {
  lead: "I build web products, edge APIs and distributed backends with TypeScript, Next.js, Node.js and Cloudflare Workers.",
  paragraphs: [
    "I’ve been building software since 2022. My work includes multi-platform POS integrations, biotech backend services, Paystack payments and platforms designed for low-bandwidth connections.",
    "I’m building Exergy Intelligence, a freight and landed-cost platform for fleets and importers, and learning Go for distributed systems.",
    "I also take on client work through my own studio, 0to1 Dev Solutions, delivering websites and web apps for small businesses.",
    "I started out as an IT administrator for a campus of schools and a hospital in Jos, and built my computer science and DSA foundations alongside it through Harvard CS50 on edX, Kaggle and freeCodeCamp. I also hold the Google Data Analytics Professional Certificate (Coursera, 2023).",
    "Outside of software, I play five-string bass and engineer live audio.",
  ],
} as const;

/** Questions prospective clients ask before getting in touch. Shown on the page and as FAQPage data. */
export const faqs = [
  {
    q: "Are you available for new projects?",
    a: `Yes. I'm currently taking on new freelance and contract work, from MVPs to new features on existing products. Send a short brief through the contact form or email ${site.email}.`,
  },
  {
    q: "Can you revamp or redesign my existing website?",
    a: "Yes. I audit what you have, then redesign it with a modern, mobile-first layout, speed it up, fix technical SEO issues and move it to a maintainable stack such as React or Next.js, keeping your content, URLs and search rankings intact.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: `Yes. I work remotely and already collaborate with distributed teams. I'm based in Nigeria (${site.timezone}), which overlaps comfortably with European working hours and part of the US day.`,
  },
  {
    q: "What kind of projects can you build?",
    a: "Business websites, landing pages, portfolios and full-stack web applications with React or Next.js frontends styled in Tailwind CSS and Node.js/Express backends, REST and real-time APIs, payment flows with Paystack, databases on MongoDB, Supabase and Firebase, Dockerised deployments, and cross-platform mobile apps with React Native.",
  },
  {
    q: "Can you turn my Figma designs into a working website?",
    a: "Yes. I translate Figma mockups into responsive React interfaces with clean, semantic layouts and considered micro-interactions, then connect them to the backend and data they need.",
  },
  {
    q: "Do you take on anything besides development?",
    a: "Occasionally, writing. I ghostwrite and edit technical content such as blog posts, website copy, case studies and documentation, and help researchers and professionals with academic writing and editing: journal articles, grant proposals, literature reviews and referencing. I don't write coursework or theses for students to submit as their own.",
  },
  {
    q: "How do we get started?",
    a: "Tell me about your goals, timeline and any designs or links through the contact form, or email me directly, and we'll take it from there.",
  },
] as const;
