import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { PROFILE } from "../data/profile";
import { HeroScene3D } from "./HeroScene3D";

export function HeroSection({
  ready,
  onOpenResume,
}: {
  ready: boolean;
  onOpenResume: () => void;
}) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const currentRole = PROFILE.roles[roleIndex];

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-5 pt-28 pb-10 sm:px-8 lg:px-14"
    >
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-40" aria-hidden="true" />

      {/* Center Interactive 3D WebGL Sculpture */}
      <HeroScene3D />

      {/* Subtle radial vignette to keep typography razor-sharp */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,9,14,0.45)_0%,rgba(7,9,14,0.72)_54%,#07090e_88%)] sm:bg-[radial-gradient(circle_at_center,rgba(7,9,14,0.18)_18%,#07090e_84%)]"
        aria-hidden="true"
      />

      {/* Top availability badge */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between transition-all duration-1000 ${
          ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0b0f18]/70 px-3.5 py-1.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="text-xs text-slate-300">
            {PROFILE.availability}
          </span>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />
          {PROFILE.location}
        </span>
      </div>

      {/* Main asymmetric typography */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between py-10">
        {/* Left: Greeting + Name */}
        <div
          className={`space-y-3 transition-all duration-1000 delay-150 ${
            ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm text-slate-400">
            Hello, I&apos;m
          </p>
          <h1 className="font-display text-[clamp(3.3rem,8.5vw,7rem)] font-medium leading-[0.96] tracking-[-0.02em] text-slate-50">
            {PROFILE.firstName}
            <br />
            <span className="italic text-slate-300">{PROFILE.lastName}</span>
          </h1>
          <p className="max-w-md pt-2 text-base leading-relaxed text-slate-300/90">
            B.Tech CSE undergraduate  building scalable
            microservices, responsive web apps, and applied AI pipelines.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <a
              href="#work"
              data-cursor="View"
              className="group inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-sm font-medium text-[#07090e] transition-colors duration-200 hover:bg-teal-300"
            >
              <span>Explore work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="Git"
              className="inline-flex items-center gap-2 rounded-full border border-teal-300/40 bg-[#0b0f18]/70 px-6 py-3 text-sm font-medium text-teal-300 transition-colors hover:border-teal-300/70 hover:text-teal-200"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              data-cursor="Resume"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0f18]/70 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-teal-300/50 hover:text-teal-300"
            >
              <FileText className="h-4 w-4 text-teal-300" />
              <span>Resume</span>
            </button>
          </div>
        </div>

        {/* Right: Animated Cycling Role */}
        <div
          className={`flex flex-col items-start lg:items-end text-left lg:text-right transition-all duration-1000 delay-300 ${
            ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs text-slate-400 mb-2">
            Currently focused as
          </span>
          <div className="min-h-[88px] sm:min-h-[120px] flex flex-col justify-center">
            <div key={roleIndex} className="animate-role-in">
              <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.04] tracking-tight text-slate-100">
                {currentRole.top}
              </p>
              <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-normal italic leading-[1.04] tracking-tight text-slate-300">
                {currentRole.bottom}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            {PROFILE.roles.map((_, i) => (
              <button
                key={i}
                onClick={() => setRoleIndex(i)}
                aria-label={`Show role ${i + 1}`}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === roleIndex ? "w-8 bg-teal-300" : "w-2 bg-white/25 hover:bg-teal-300/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom strip with scroll cue & tech marquee */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 border-t border-white/10 pt-5">
        <a
          href="#about"
          className="group inline-flex items-center gap-3 text-xs text-teal-300 hover:text-teal-200 transition-colors shrink-0"
        >
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-teal-300/40 p-1 group-hover:border-teal-300/70">
            <span className="h-1.5 w-1 rounded-full bg-teal-300" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <div className="hidden md:block flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max items-center gap-8 animate-marquee font-mono text-xs text-slate-400">
            {[
              "Node.js",
              "TypeScript",
              "Next.js",
              "RabbitMQ",
              "Socket.IO",
              "Redis",
              "MongoDB",
              "Python",
              "OpenAI Whisper",
              "RAG",
              "Docker",
              "Google Cloud",
              "Node.js",
              "TypeScript",
              "Next.js",
              "RabbitMQ",
              "Socket.IO",
              "Redis",
              "MongoDB",
              "Python",
              "OpenAI Whisper",
              "RAG",
              "Docker",
              "Google Cloud",
            ].map((item, idx) => (
              <span key={idx} className="flex items-center gap-3 whitespace-nowrap">
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <span className="text-xs text-slate-500 shrink-0 tabular-nums">
          CGPA 8.12 / 2029
        </span>
      </div>
    </section>
  );
}
