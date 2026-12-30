# Shreya Bhosale — Interactive 3D Developer Portfolio

An animated, interactive portfolio website built for **Shreya Bhosale** using **React, TypeScript, Vite, Tailwind CSS, Three.js, GSAP (ScrollTrigger), and Matter.js**.

## Highlights

- **Interactive 3D Hero Stage (Three.js)** — Procedural crystalline core with iridescent Fresnel shell, orbiting glass rings, data satellites, and ambient particle constellation reacting to mouse and scroll.
- **Kinetic Preloader & Magnetic Custom Cursor** — Smooth percentage curtain reveal and context-aware desktop cursor (`VIEW`, `PLAY`, `DRAG`, `COPY`).
- **Scroll-Scrubbed About & Timeline (GSAP)** — Word-by-word highlight reveal and glowing vertical journey beam showcasing SPPU education, shipped projects, and Code With Harry certifications.
- **Interactive Project Showcases**:
  - **Real-Time Chat Application (Microservices)** — Animated architecture topology preview with simulated sub-100ms event trace across RabbitMQ, Redis, JWT, Socket.IO, MongoDB, and Cloudinary.
  - **RAG-based AI Teaching Assistant** — Interactive student query preview demonstrating Whisper → vector embedding retrieval with timestamp-cited LLM answers.
  - **Solar Skimmer – 2D Endless Runner** — Actually playable 60 FPS HTML5 Canvas mini-game with gravity physics, AABB collision detection, and `localStorage` high-score persistence.
- **Physics Tech Stack Playground (Matter.js)** — Grabbable, draggable, tossable skill spheres with **Zero-G Mode**, **Pulse**, and **Drop** controls, paired with a scannable categorized skills matrix.
- **One-Click Contact** — Instant copy-to-clipboard email (`Shreyabhosale711@gmail.com`), phone, GitHub (`@Shreyaaaa07`), and LinkedIn cards.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customize Your Details

All profile details, links, projects, education, certifications, and skills live in one file:

- [`src/data/profile.ts`](src/data/profile.ts) — Update `linkedin` with your exact LinkedIn profile URL (and optionally add specific project GitHub repo links under `PROJECTS[i].repoUrl`).
