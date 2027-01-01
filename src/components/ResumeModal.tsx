import { useEffect } from "react";
import { FileText, Github, Linkedin, Mail, Phone, Printer, X } from "lucide-react";
import { PROFILE } from "../data/profile";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_PROJECTS = [
  {
    title: "Real-Time Chat Application (Microservices)",
    date: "Aug–Sept 2026",
    stack: "Node.js, TypeScript, Next.js, Socket.IO, MongoDB, Redis, RabbitMQ, Cloudinary",
    bullets: [
      "Architected a microservices-based real-time chat application with dedicated User, Chat, and Mail services communicating via RabbitMQ message broker.",
      "Implemented bidirectional messaging via Socket.IO, achieving sub-100ms real-time latency across concurrent sessions.",
      "Integrated Redis for session caching and JWT-based authentication for secure, stateless user authorization across services.",
      "Built a modern responsive frontend with Next.js 16 and Tailwind CSS, featuring Cloudinary-powered media uploads for image sharing.",
    ],
  },
  {
    title: "Solar Skimmer – 2D Browser Endless Runner",
    date: "July 2026",
    stack: "JavaScript (ES6+), HTML5 Canvas API, CSS3, Web Storage API",
    bullets: [
      "Engineered a lightweight, zero-dependency 2D endless runner using vanilla JavaScript and the HTML5 Canvas API, achieving a steady 60 FPS render loop via requestAnimationFrame.",
      "Implemented core game mechanics from scratch, including gravity physics, jump/dive kinetics, procedural obstacle generation, and AABB (Axis-Aligned Bounding Box) collision detection.",
      "Designed a fully responsive layout with touch controls and safe-area insets, enabling cross-platform play across desktop and mobile browsers.",
      "Integrated browser localStorage for persistent high-score tracking across sessions without requiring external backend infrastructure.",
    ],
  },
  {
    title: "RAG-based AI Teaching Assistant",
    date: "July–Aug 2026",
    stack: "Python, RAG, OpenAI API / LLM, Whisper, Vector Embeddings, Pandas, Joblib",
    bullets: [
      "Architected a Retrieval-Augmented Generation (RAG) system to transcribe, chunk, and index video course materials for contextual Q&A.",
      "Integrated OpenAI Whisper to extract accurate, timestamped audio transcriptions from MP3 chunks for structured processing.",
      "Generated vector embeddings and managed metadata chunks using Pandas and Joblib to retrieve relevant course context efficiently.",
      "Designed tailored RAG prompts for LLMs to generate precise, timestamp-cited answers based on top matching video segments.",
    ],
  },
];

const RESUME_SKILLS = [
  { label: "Languages", value: "Python, JavaScript, HTML, CSS, TypeScript" },
  {
    label: "Frameworks & Libraries",
    value: "Node.js, Next.js, React.js, Socket.IO, Tailwind CSS, Pandas, NumPy, Matplotlib",
  },
  { label: "Databases", value: "MySQL, MongoDB, Redis" },
  { label: "Messaging and Auth", value: "RabbitMQ, JWT" },
  {
    label: "Data & Analytics",
    value: "Power BI, Power Query, DAX, Data Cleaning, Feature Engineering, Visualization",
  },
  { label: "AI/ML", value: "RAG, Whisper, Vector Embeddings" },
  { label: "Tools", value: "Git, Docker, Jupyter, VS Code, Anaconda" },
  { label: "Cloud Platforms", value: "Google Cloud" },
];

const CERTIFICATIONS = [
  {
    title: "Job Ready Data Science Course",
    instructor: "Code With Harry",
    date: "August 2026",
  },
  {
    title: "Python Bootcamp",
    instructor: "Code With Harry",
    date: "June 2026",
  },
];

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md print:static print:block print:bg-white print:p-0"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
    >
      <div
        className="resume-print-root relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0b0f18] shadow-2xl print:max-h-none print:rounded-none print:border-0 print:bg-white print:text-black print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#07090e]/90 px-5 py-3.5 print:hidden">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-teal-300/30 bg-teal-300/10 text-teal-300">
              <FileText className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-sm font-medium text-slate-100">Resume</p>
              <p className="text-[11px] text-slate-400">{PROFILE.fullName} · B.Tech CSE</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              data-cursor="Print"
              className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/40 bg-teal-300/10 px-3.5 py-1.5 text-xs font-medium text-teal-300 transition-colors hover:border-teal-300/70 hover:bg-teal-300/20"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Save / Print PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              data-cursor="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition-colors hover:border-white/30 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Content */}
        <div className="overflow-y-auto px-6 py-7 sm:px-10 sm:py-9 print:overflow-visible print:p-6">
          {/* Header */}
          <header className="border-b border-white/10 pb-5 text-center print:border-slate-300">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-50 print:text-slate-900">
              {PROFILE.fullName}
            </h2>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-300 print:text-slate-700">
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1 hover:text-teal-300 print:text-slate-700"
              >
                <Phone className="h-3 w-3 text-teal-300 print:hidden" />
                <span>{PROFILE.phone}</span>
              </a>
              <span className="text-slate-600 print:text-slate-400">|</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1 hover:text-teal-300 print:text-slate-700"
              >
                <Mail className="h-3 w-3 text-teal-300 print:hidden" />
                <span>{PROFILE.email}</span>
              </a>
              <span className="text-slate-600 print:text-slate-400">|</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-teal-300 print:text-slate-700"
              >
                <Linkedin className="h-3 w-3 text-teal-300 print:hidden" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-600 print:text-slate-400">|</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-teal-300 print:text-slate-700"
              >
                <Github className="h-3 w-3 text-teal-300 print:hidden" />
                <span>GitHub</span>
              </a>
            </div>
          </header>

          {/* Profile */}
          <section className="mt-6">
            <h3 className="border-b border-white/10 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-300 print:border-slate-300 print:text-slate-900">
              Profile
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 print:text-slate-800">
              {PROFILE.bioStatement}
            </p>
          </section>

          {/* Education */}
          <section className="mt-6">
            <h3 className="border-b border-white/10 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-300 print:border-slate-300 print:text-slate-900">
              Education
            </h3>
            <div className="mt-2.5 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="text-sm font-semibold text-slate-100 print:text-slate-900">
                Savitribai Phule Pune University, Pune, India
              </p>
              <span className="text-xs font-mono text-slate-400 print:text-slate-700">
                Expected June 2029
              </span>
            </div>
            <p className="text-sm italic text-slate-300 print:text-slate-800">
              B.Tech in Computer Science and Engineering | CGPA: 8.12
            </p>
            <p className="mt-1 text-xs text-slate-400 print:text-slate-700">
              <span className="font-medium text-slate-300 print:text-slate-900">
                Relevant Courses:
              </span>{" "}
              Data Structures Algorithms, Operating System, Digital Logic, OOP
            </p>
          </section>

          {/* Projects */}
          <section className="mt-6">
            <h3 className="border-b border-white/10 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-300 print:border-slate-300 print:text-slate-900">
              Projects
            </h3>
            <div className="mt-3 space-y-5">
              {RESUME_PROJECTS.map((proj) => (
                <div key={proj.title}>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <h4 className="text-sm font-semibold text-slate-100 print:text-slate-900">
                      {proj.title}
                    </h4>
                    <span className="text-xs font-mono text-slate-400 print:text-slate-700">
                      {proj.date}
                    </span>
                  </div>
                  <p className="text-xs italic text-teal-300/90 print:text-slate-700">
                    {proj.stack}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs sm:text-[13px] leading-relaxed text-slate-300 print:text-slate-800">
                    {proj.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-6">
            <h3 className="border-b border-white/10 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-300 print:border-slate-300 print:text-slate-900">
              Technical Skills
            </h3>
            <div className="mt-2.5 grid gap-1.5 text-xs sm:text-[13px]">
              {RESUME_SKILLS.map((skill) => (
                <div
                  key={skill.label}
                  className="grid grid-cols-1 gap-0.5 sm:grid-cols-[170px_1fr] sm:gap-3"
                >
                  <span className="font-semibold text-slate-200 print:text-slate-900">
                    {skill.label}
                  </span>
                  <span className="text-slate-300 print:text-slate-800">{skill.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mt-6">
            <h3 className="border-b border-white/10 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-300 print:border-slate-300 print:text-slate-900">
              Certifications
            </h3>
            <ul className="mt-2.5 list-disc space-y-1 pl-4 text-xs sm:text-[13px] text-slate-300 print:text-slate-800">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <span className="font-semibold text-slate-100 print:text-slate-900">
                    {cert.title}
                  </span>{" "}
                  | Instructor : {cert.instructor} | {cert.date}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
