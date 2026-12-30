import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "../data/profile";
import { HeroScene3D } from "./HeroScene3D";

export function HeroSection({ ready }: { ready: boolean }) {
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
      {/* Ambient background glow orbs */}
      <div
        className="ambient-orb -top-32 left-1/4 h-[460px] w-[460px] bg-teal-400/20"
        aria-hidden="true"
      />
      <div
        className="ambient-orb bottom-0 right-1/4 h-[420px] w-[420px] bg-indigo-500/20"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-60" aria-hidden="true" />

      {/* Center Interactive 3D WebGL Sculpture */}
      <HeroScene3D />

      {/* Subtle radial vignette to keep typography razor-sharp */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,9,14,0.35)_0%,rgba(7,9,14,0.62)_52%,#07090e_86%)] sm:bg-[radial-gradient(circle_at_center,transparent_18%,#07090e_82%)]"
        aria-hidden="true"
      />

      {/* Top availability badge */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between transition-all duration-1000 ${
          ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0b0f18]/65 px-3.5 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-teal-300 animate-pulse-ring" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-300" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-slate-300">
            {PROFILE.availability}
          </span>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-teal-300" />
          {PROFILE.location}
        </span>
      </div>

      {/* Main asymmetric kinetic typography */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between py-10">
        {/* Left: Greeting + Name */}
        <div
          className={`space-y-2 transition-all duration-1000 delay-150 ${
            ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-teal-300">
            Hello! I&apos;m
          </p>
          <h1 className="font-display text-[clamp(3.3rem,9vw,7.4rem)] font-bold leading-[0.9] tracking-[-0.04em] text-slate-50 drop-shadow-[0_10px_40px_rgba(0,0,0,0.65)]">
            {PROFILE.firstName.toUpperCase()}
            <br />
            <span className="text-stroke-subtle">{PROFILE.lastName.toUpperCase()}</span>
          </h1>
          <p className="max-w-md pt-3 text-sm sm:text-base leading-relaxed text-slate-300/90">
            B.Tech CSE undergraduate at Savitribai Phule Pune University building scalable
            microservices, responsive web apps, and applied AI pipelines.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <a
              href="#work"
              data-cursor="VIEW"
              className="group inline-flex items-center gap-2 rounded-full bg-teal-300 px-6 py-3 text-sm font-semibold text-[#07090e] transition-all duration-300 hover:bg-white hover:shadow-[0_0_28px_rgba(94,234,212,0.5)]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="GIT"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0f18]/60 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition-all hover:border-teal-300/50 hover:text-teal-200"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right: Animated Cycling Role */}
        <div
          className={`flex flex-col items-start lg:items-end text-left lg:text-right transition-all duration-1000 delay-300 ${
            ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-slate-400 mb-2">
            Currently Focused As
          </span>
          <div className="min-h-[88px] sm:min-h-[120px] flex flex-col justify-center">
            <div key={roleIndex} className="animate-role-in">
              <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[0.96] tracking-tight text-slate-100">
                {currentRole.top}
              </p>
              <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[0.96] tracking-tight text-gradient-accent">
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
                  i === roleIndex ? "w-8 bg-teal-300" : "w-2 bg-white/20 hover:bg-white/40"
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
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-slate-400 hover:text-teal-300 transition-colors shrink-0"
        >
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/25 p-1 group-hover:border-teal-300/60">
            <span className="h-1.5 w-1 rounded-full bg-teal-300 animate-bounce" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <div className="hidden md:block flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max items-center gap-8 animate-marquee font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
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
                <span className="h-1 w-1 rounded-full bg-teal-300/70" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <span className="font-mono text-[11px] tracking-[0.18em] text-slate-500 shrink-0">
          CGPA 8.12 / 2029
        </span>
      </div>
    </section>
  );
}
