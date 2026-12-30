export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  date: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  visualType: "microservices" | "rag" | "game";
  repoUrl: string;
  liveUrl?: string;
  videoUrl?: string;
  accent: string;
}

export interface DomainItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  tools: string[];
  accent: string;
}

export interface JourneyItem {
  year: string;
  type: "EDUCATION" | "PROJECT" | "CERTIFICATION";
  title: string;
  org: string;
  meta: string;
  description: string;
  tags: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface PhysicsSkill {
  name: string;
  group: "core" | "backend" | "ai" | "data" | "tools";
  color: string;
  radius: number;
}

export const PROFILE = {
  firstName: "Shreya",
  lastName: "Bhosale",
  fullName: "Shreya Bhosale",
  monogram: "SB",
  location: "Pune, India",
  availability: "Open to Internships & Collaborations",
  email: "Shreyabhosale711@gmail.com",
  phone: "+91 9272062404",
  phoneHref: "tel:+919272062404",
  github: "https://github.com/Shreyaaaa07",
  githubUsername: "Shreyaaaa07",
  githubHandle: "@Shreyaaaa07",
  // Discord username handle (for display). Lanyard API requires your 17-20 digit numeric User ID.
  discordHandle: "shreya_19006",
  // Optional: set via .env (VITE_DISCORD_ID) or paste your numeric Discord User ID here for Lanyard
  discordId: import.meta.env.VITE_DISCORD_ID ?? "",
  // Spotify profile link
  spotifyUrl: "https://open.spotify.com/user/31vipt2nvdzha744nvnzxldga4uy?si=32985525f39a40d5",
  // Optional: set via .env (VITE_SPOTIFY_API_URL=/api/spotify) when deploying api/spotify.ts
  spotifyApiUrl: import.meta.env.VITE_SPOTIFY_API_URL ?? "",
  // Optional: set via .env (VITE_WEB3FORMS_ACCESS_KEY) or paste your real Web3Forms key here
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "",
  // Replace with your exact LinkedIn profile URL
  linkedin: "https://www.linkedin.com/in/shreya-bhosale",
  linkedinNeedsUpdate: true,
  roles: [
    { top: "FULL-STACK", bottom: "ENGINEER" },
    { top: "MICROSERVICES", bottom: "ARCHITECT" },
    { top: "APPLIED AI", bottom: "BUILDER" },
  ],
  bioStatement:
    "Computer Science undergraduate specializing in scalable microservices, full-stack web architectures, and applied machine learning. Experienced in building high-concurrency real-time systems, RAG workflows, and GPU-accelerated computer vision pipelines using Node.js, Next.js, and PyTorch.",
  aboutEditorial:
    "I engineer resilient backend systems, real-time web experiences, and applied AI workflows — turning complex distributed architectures and LLM pipelines into fast, crisp, interactive software.",
  metrics: [
    { value: "8.12", label: "B.Tech CGPA", detail: "SPPU, Pune" },
    { value: "<100ms", label: "Real-Time Latency", detail: "Socket.IO + Redis" },
    { value: "60 FPS", label: "Canvas Game Loop", detail: "Zero Dependencies" },
    { value: "03", label: "Featured Builds", detail: "2026 Shipped" },
  ],
};

export const DOMAINS: DomainItem[] = [
  {
    id: "distribute",
    index: "01",
    title: "DISTRIBUTE",
    tagline: "Scalable Microservices & Real-Time Systems",
    description:
      "Designing event-driven backend architectures that stay responsive under concurrent load — separating domains cleanly with message brokers, in-memory caching, and stateless auth.",
    capabilities: [
      "Microservices orchestration (User, Chat & Mail)",
      "Async message queues with RabbitMQ",
      "Bidirectional real-time sockets via Socket.IO",
      "Redis session caching & JWT authorization",
    ],
    tools: ["Node.js", "TypeScript", "RabbitMQ", "Socket.IO", "Redis", "MongoDB", "JWT", "Docker"],
    accent: "#5eead4",
  },
  {
    id: "develop",
    index: "02",
    title: "DEVELOP",
    tagline: "Full-Stack Web & Interactive Interfaces",
    description:
      "Crafting responsive, high-framerate web applications from modern Next.js frontends and cloud media pipelines down to zero-dependency HTML5 Canvas physics loops.",
    capabilities: [
      "Responsive apps with Next.js & Tailwind CSS",
      "Media upload workflows with Cloudinary",
      "60 FPS requestAnimationFrame Canvas engines",
      "Cross-platform desktop & mobile UX",
    ],
    tools: ["Next.js", "React.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5 Canvas", "CSS3"],
    accent: "#22d3ee",
  },
  {
    id: "intelligence",
    index: "03",
    title: "INTELLIGENCE",
    tagline: "Applied AI, RAG & Data Analytics",
    description:
      "Building practical Retrieval-Augmented Generation workflows and analytics pipelines — from Whisper transcription and vector embeddings to structured dashboards and feature engineering.",
    capabilities: [
      "Timestamped audio transcription with Whisper",
      "Chunking, vector embeddings & metadata indexing",
      "Citation-grounded LLM prompt engineering",
      "Data cleaning, visualization & BI modeling",
    ],
    tools: ["Python", "RAG", "OpenAI Whisper", "LLMs", "Pandas", "NumPy", "Power BI", "DAX"],
    accent: "#818cf8",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "realtime-chat-microservices",
    index: "01",
    title: "Real-Time Chat Application",
    shortTitle: "Microservices Chat",
    subtitle: "Event-Driven Microservices Architecture",
    date: "Aug–Sept 2026",
    category: "Distributed Systems",
    summary:
      "A microservices-based real-time chat platform splitting User, Chat, and Mail workloads across RabbitMQ, achieving sub-100ms bidirectional Socket.IO messaging with Redis session caching and JWT auth.",
    highlights: [
      "Architected a microservices-based real-time chat application with dedicated User, Chat, and Mail services communicating via RabbitMQ message broker.",
      "Implemented bidirectional messaging via Socket.IO, achieving sub-100ms real-time latency across concurrent sessions.",
      "Integrated Redis for session caching and JWT-based authentication for secure, stateless user authorization across services.",
      "Built a modern responsive frontend with Next.js 16 and Tailwind CSS, featuring Cloudinary-powered media uploads for image sharing.",
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "Next.js",
      "Socket.IO",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "Cloudinary",
      "JWT",
      "Tailwind CSS",
    ],
    metrics: [
      { label: "Latency", value: "<100ms" },
      { label: "Services", value: "3 Core" },
      { label: "Broker", value: "RabbitMQ" },
    ],
    visualType: "microservices",
    repoUrl: "https://github.com/Shreyaaaa07",
    accent: "#5eead4",
  },
  {
    id: "rag-ai-teaching-assistant",
    index: "02",
    title: "RAG-based AI Teaching Assistant",
    shortTitle: "AI Teaching Assistant",
    subtitle: "Video Transcription & Citation-Grounded Q&A",
    date: "July–Aug 2026",
    category: "Applied AI / RAG",
    summary:
      "An end-to-end Retrieval-Augmented Generation pipeline that transcribes course videos with OpenAI Whisper, indexes timestamped vector embeddings, and answers learner questions with exact video citations.",
    highlights: [
      "Architected a Retrieval-Augmented Generation (RAG) system to transcribe, chunk, and index video course materials for contextual Q&A.",
      "Integrated OpenAI Whisper to extract accurate, timestamped audio transcriptions from MP3 chunks for structured processing.",
      "Generated vector embeddings and managed metadata chunks using Pandas and Joblib to retrieve relevant course context efficiently.",
      "Designed tailored RAG prompts for LLMs to generate precise, timestamp-cited answers based on top matching video segments.",
    ],
    stack: [
      "Python",
      "RAG",
      "OpenAI API / LLM",
      "Whisper",
      "Vector Embeddings",
      "Pandas",
      "Joblib",
    ],
    metrics: [
      { label: "Pipeline", value: "Whisper → RAG" },
      { label: "Citations", value: "Timestamped" },
      { label: "Index", value: "Joblib + Pandas" },
    ],
    visualType: "rag",
    repoUrl: "https://github.com/Shreyaaaa07",
    accent: "#818cf8",
  },
  {
    id: "solar-skimmer",
    index: "03",
    title: "Solar Skimmer",
    shortTitle: "Solar Skimmer 2D",
    subtitle: "2D Browser Endless Runner • Live Playable Demo",
    date: "July 2026",
    category: "Creative Engineering",
    summary:
      "A lightweight, zero-dependency 2D endless runner engineered from scratch with vanilla JavaScript and HTML5 Canvas — complete with gravity physics, AABB collision detection, and persistent high scores.",
    highlights: [
      "Engineered a lightweight, zero-dependency 2D endless runner using vanilla JavaScript and the HTML5 Canvas API, achieving a steady 60 FPS render loop via requestAnimationFrame.",
      "Implemented core game mechanics from scratch, including gravity physics, jump/dive kinetics, procedural obstacle generation, and AABB (Axis-Aligned Bounding Box) collision detection.",
      "Designed a fully responsive layout with touch controls and safe-area insets, enabling cross-platform play across desktop and mobile browsers.",
      "Integrated browser localStorage for persistent high-score tracking across sessions without requiring external backend infrastructure.",
    ],
    stack: [
      "JavaScript (ES6+)",
      "HTML5 Canvas API",
      "CSS3",
      "Web Storage API",
    ],
    metrics: [
      { label: "Frame Rate", value: "60 FPS" },
      { label: "Dependencies", value: "Zero" },
      { label: "Physics", value: "AABB + Gravity" },
    ],
    visualType: "game",
    repoUrl: "https://github.com/Shreyaaaa07/solar-skimmer",
    // liveUrl: "https://your-solar-skimmer-live-url",
    // videoUrl: "/videos/solar-skimmer.mp4",
    accent: "#22d3ee",
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    year: "2025 – 2029",
    type: "EDUCATION",
    title: "B.tech student in Computer Science & Engineering",
    org: "Savitribai Phule Pune University, Pune, India",
    meta: "CGPA: 8.12 • Expected June 2029",
    description:
      "Building strong foundations across algorithms, systems architecture, and object-oriented engineering while shipping full-stack and applied AI projects alongside coursework.",
    tags: ["Data Structures & Algorithms", "Operating Systems", "Digital Logic", "OOP"],
  },
  {
    year: "AUG – SEPT 2026",
    type: "PROJECT",
    title: "Distributed Systems & Real-Time Engineering",
    org: "Real-Time Chat Application (Microservices)",
    meta: "Node.js • RabbitMQ • Redis • Socket.IO",
    description:
      "Designed multi-service messaging infrastructure separating User, Chat, and Mail workloads with stateless JWT auth, Redis caching, and sub-100ms WebSocket delivery.",
    tags: ["Microservices", "Next.js 16", "Cloudinary", "MongoDB"],
  },
  {
    year: "AUGUST 2026",
    type: "CERTIFICATION",
    title: "Job Ready Data Science Course",
    org: "Instructor: Code With Harry",
    meta: "Certified • August 2026",
    description:
      "Hands-on specialization spanning data cleaning, exploratory analysis, feature engineering, visualization, Power BI, DAX, and applied Python ML workflows.",
    tags: ["Data Science", "Power BI", "Pandas", "Feature Engineering"],
  },
  {
    year: "JULY – AUG 2026",
    type: "PROJECT",
    title: "Applied AI & Creative Web Builds",
    org: "RAG AI Teaching Assistant & Solar Skimmer",
    meta: "Python • Whisper • HTML5 Canvas",
    description:
      "Delivered both a timestamp-cited Whisper + RAG video Q&A assistant and a zero-dependency 60 FPS browser endless runner with persistent local storage.",
    tags: ["RAG", "OpenAI Whisper", "Vector Embeddings", "Canvas API"],
  },
  {
    year: "JUNE 2026",
    type: "CERTIFICATION",
    title: "Python Bootcamp",
    org: "Instructor: Code With Harry",
    meta: "Certified • June 2026",
    description:
      "Intensive Python programming foundation covering core data structures, modular scripting, automation, and problem-solving patterns for AI and backend work.",
    tags: ["Python", "Problem Solving", "Scripting"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["Node.js", "Next.js", "React.js", "Socket.IO", "Tailwind CSS", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    category: "Databases",
    skills: ["MySQL", "MongoDB", "Redis"],
  },
  {
    category: "Messaging & Auth",
    skills: ["RabbitMQ", "JWT"],
  },
  {
    category: "Data & Analytics",
    skills: ["Power BI", "Power Query", "DAX", "Data Cleaning", "Feature Engineering", "Visualization"],
  },
  {
    category: "AI / ML",
    skills: ["RAG", "Whisper", "Vector Embeddings"],
  },
  {
    category: "Tools & Cloud",
    skills: ["Git", "Docker", "Jupyter", "VS Code", "Anaconda", "Google Cloud"],
  },
];

export const PHYSICS_SKILLS: PhysicsSkill[] = [
  { name: "TypeScript", group: "core", color: "#38bdf8", radius: 44 },
  { name: "Python", group: "ai", color: "#5eead4", radius: 46 },
  { name: "Next.js", group: "core", color: "#e2e8f0", radius: 42 },
  { name: "Node.js", group: "backend", color: "#4ade80", radius: 43 },
  { name: "React", group: "core", color: "#22d3ee", radius: 40 },
  { name: "RabbitMQ", group: "backend", color: "#fb923c", radius: 45 },
  { name: "Socket.IO", group: "backend", color: "#94a3b8", radius: 43 },
  { name: "Redis", group: "backend", color: "#f87171", radius: 38 },
  { name: "MongoDB", group: "backend", color: "#34d399", radius: 44 },
  { name: "RAG", group: "ai", color: "#818cf8", radius: 38 },
  { name: "Whisper", group: "ai", color: "#a78bfa", radius: 42 },
  { name: "Pandas", group: "data", color: "#60a5fa", radius: 40 },
  { name: "Docker", group: "tools", color: "#38bdf8", radius: 40 },
  { name: "JWT", group: "backend", color: "#f472b6", radius: 35 },
  { name: "MySQL", group: "backend", color: "#2dd4bf", radius: 39 },
  { name: "Power BI", group: "data", color: "#fbbf24", radius: 42 },
  { name: "Tailwind", group: "core", color: "#22d3ee", radius: 41 },
  { name: "GCP", group: "tools", color: "#93c5fd", radius: 36 },
  { name: "NumPy", group: "data", color: "#67e8f9", radius: 38 },
  { name: "Git", group: "tools", color: "#fca5a5", radius: 34 },
];
