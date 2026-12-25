# Oheha Ebibi

**Full-Stack & Backend Software Engineer**

Lagos, Nigeria (WAT, UTC+1) · Remote  
[info@ohehaebibi.dev](mailto:info@ohehaebibi.dev) · [ohehaebibi.dev](https://ohehaebibi.dev/) · [github.com/elshaddaioheha](https://github.com/elshaddaioheha) · [linkedin.com/in/oheha-ebibi](https://linkedin.com/in/oheha-ebibi) · [x.com/0hehaebib1](https://x.com/0hehaebib1)

Available for work.

## Summary

Building software since 2022, on a foundation of hands-on IT administration and a Google Data Analytics certificate. I design and ship resilient web products, edge APIs, and distributed backends with TypeScript, Next.js, Node.js, Cloudflare Workers, Redis, and Docker. Currently building Exergy Intelligence, a corridor and landed-cost engine for volatile logistics markets, while learning Go for distributed systems.

Previously engineered multi-platform POS integrations, biotech backend infrastructure, Paystack payment rails, and low-bandwidth platforms.

## Skills

**Core:** TypeScript · Next.js · Node.js · Fastify · Cloudflare Workers · PostgreSQL · Redis · Docker · Go (learning)

**Also used:** React · Tailwind CSS · Express · Django · React Native · MongoDB · Supabase · Firebase · BullMQ · Zod · Paystack · GitHub Actions · Solidity · Hedera · Linux (Ubuntu, Debian)

## Experience

### Founder & Lead Engineer — Exergy Intelligence
Lagos, Nigeria · Sep 2026 — Present

Architecting a multi-tenant freight and landed-cost intelligence platform with Next.js, Fastify, Redis, and BullMQ.

- Designed a TypeScript monorepo: a Next.js web app, a Fastify REST API with OpenAPI docs, and BullMQ workers on Redis, sharing types and Zod validation.
- Label every cost figure as observed, estimated, or forecast, with an explicit confidence score.
- Multi-tenant data layer with organisation isolation and role-based access for owners, fleet managers, procurement, and analysts.

### Software Engineer — Bolojar Technologies
Full-time · Lagos, Nigeria · Apr 2026 — Nov 2026

- Built client applications with React, backed by Node.js and Express services.
- Configured MongoDB, Supabase and Firebase and used Docker for local and deployment environments.
- Shipped a client product that reached 40,000 visitors in under 3 months.

### Backend Developer — AZ-Genes
Part-time · Malaga, Spain (Remote) · Oct 2024 — Mar 2026

- Containerized Node.js services for regulated biotech workflows and hardened authentication and logging.
- Improved database retrieval performance by about 40% through query optimization.
- Built mock servers so offline QA could continue when partner APIs were unavailable.

### Contract Developer (Full-Stack) — The Oloja Foundation
Contract · Remote · Nov 2025 — Jan 2026

- Delivered the official Next.js platform with Paystack recurring donations and campaign pages for donor and partner reporting.
- Used edge rendering and compressed media for constrained mobile connections, reaching a 90+ Lighthouse score.

### Freelance Full-Stack Developer — 0to1 Dev Solutions
Freelance · Remote · 2022 — Present

- Scope, price and deliver websites and web apps for small businesses under my own studio, 0to1 Dev Solutions.
- Shipped marketplaces, payment flows and AI text-processing apps for clients and my own products with React, Next.js, Node.js and Flask.
- Design REST APIs and database schemas, integrate third-party services and deploy with Docker.

### IT Administrator — Haven of Hope
Full-time · Jos, Nigeria · Feb 2022 — Jul 2023

- Ran IT for a campus of schools and a hospital: installed and maintained Windows, Ubuntu and Debian machines and fixed staff hardware and software faults.
- Maintained student and staff databases and compiled examination results.
- Organized financial and pharmacy records so staff could find and update them faster.
- Built computer science and data structures & algorithms foundations in parallel through edX (Harvard CS50) and Kaggle.

## Selected Projects

### Diamond Girl — Multi-Platform POS Integration
2026 · Flagship · [diamond-girl-api.diamondgirl.workers.dev](https://diamond-girl-api.diamondgirl.workers.dev/)

Edge-deployed POS integration API unifying physical point-of-sale checkouts, online storefronts, and multi-platform order and inventory sync on Cloudflare Workers.

- Merchants running terminals and online channels were losing stock accuracy to inventory drift, duplicate orders, and fragmented reconciliation.
- TypeScript API on Cloudflare Workers ingests and normalizes checkout and webhook events, with idempotent order processing and real-time catalog sync.
- One low-latency API is the source of truth for in-store and online stock and fulfillment.
- Stack: TypeScript, Cloudflare Workers, REST, webhooks.

### Exergy Intelligence
2026 · In progress · [exergyintelligence.tech](https://exergyintelligence.tech)

Multi-tenant corridor trip costing and landed-cost engine for Nigerian fleets and importers.

- Prices a corridor such as Lagos to Kano leg by leg at the state where the truck refuels, then adds driver, toll, and maintenance costs.
- Breaks landed cost into components and models how naira, diesel, and freight moves change duty, VAT, and margin.
- Documented REST API so corridor and landed costs can flow into an ERP or TMS.
- Stack: Next.js, TypeScript, Fastify, MongoDB, Redis, BullMQ, Docker.

### distriQ
2026 · Open source · [github.com/elshaddaioheha/distriQ](https://github.com/elshaddaioheha/distriQ)

Redis-backed distributed job queue for Node.js, using atomic Lua scripts in sorted sets, worker heartbeats, auto-recovery, rate limiting, and dead-letter queues.

- Atomic job scheduling and state transitions via transactional Lua scripts in Redis sorted sets.
- Multi-worker pool with heartbeats, recovery for crashed workers, and rate limiting.
- Delayed jobs, priority queues, deduplication, and a capped dead-letter queue.
- Stack: TypeScript, Node.js, Redis, Lua, Docker.

### Diamond Dreams Group
2026 · [diamonddreamsgroup.com](https://diamonddreamsgroup.com)

Unified event commerce and TEBI LMS platform with Redis session caching and adaptive video encoding for low-bandwidth networks.

- Integrated TEBI LMS with Redis-backed session caching for concurrent learners.
- Tuned video delivery so courses stay watchable on low-data connections.
- Stack: Next.js, TypeScript, Redis, Node.js, Vercel.

### Enterprise Node.js Template
2025 · Open source · [github.com/elshaddaioheha/node-template-oheha](https://github.com/elshaddaioheha/node-template-oheha)

Layered Controller–Service–Repository REST boilerplate with schema validation, unified error handling, and Winston telemetry.

- Stack: Node.js, Express, JavaScript.

### Agbejo
2025 · [agbejo.vercel.app](https://agbejo.vercel.app)

P2P escrow swap platform. On-chain settlement with Solidity, with Web2 auth bridged into wallet flows.

- Stack: Next.js, TypeScript, Solidity, Hardhat, Node.js.

### Swen-Autos
2025 · [swen-autos.vercel.app](https://swen-autos.vercel.app)

Automobile marketplace with Hedera-backed listing verification, fiat and crypto checkout, and search tuned for low-bandwidth devices.

- Stack: Next.js, TypeScript, Hedera SDK, Node.js.

### Breezefee
2024 · [breezefee-32f69.web.app](https://breezefee-32f69.web.app/)

School-fee payment gateway for parents and onboarded schools, built for peak-term concurrency and mobile checkout.

- Stack: React, TypeScript, Firebase, Node.js.

## Education & Certifications

- Google Data Analytics Professional Certificate · Coursera · Jul — Nov 2023
- Computer science and DSA (self-study) · Harvard CS50 on edX, Kaggle and freeCodeCamp · 2022 — 2024

## Additional

Play 5-string bass and engineer live audio.
