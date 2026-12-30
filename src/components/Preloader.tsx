import { useEffect, useState } from "react";
import { PROFILE } from "../data/profile";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setProgress(100);
      setExiting(true);
      const t = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(t);
    }

    let current = 0;
    const interval = window.setInterval(() => {
      const step = current < 65 ? 9 : current < 90 ? 6 : 4;
      current = Math.min(100, current + step + Math.random() * 5);
      setProgress(Math.floor(current));

      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setExiting(true), 220);
        window.setTimeout(onComplete, 920);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#07090e] px-6 py-8 md:px-12 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
      aria-hidden={exiting}
    >
      {/* Top row */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-2.5 text-slate-200">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          {PROFILE.fullName}
        </span>
        <span>{PROFILE.location}</span>
      </div>

      {/* Center hero wordmark */}
      <div className="flex flex-col items-center justify-center text-center gap-5">
        <div className="overflow-hidden">
          <p className="font-display text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-slate-100">
            {PROFILE.firstName} <span className="italic text-slate-300">{PROFILE.lastName}</span>
          </p>
        </div>
        <div className="w-56 sm:w-72 h-[1px] bg-white/15 overflow-hidden">
          <div
            className="h-full bg-slate-200 transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-slate-500">
          Loading portfolio
        </p>
      </div>

      {/* Bottom counter */}
      <div className="flex items-end justify-between">
        <span className="text-xs text-slate-500">
          Full-stack · Microservices · Applied AI
        </span>
        <span className="font-display text-5xl sm:text-7xl font-medium tabular-nums leading-none text-slate-100">
          {String(progress).padStart(2, "0")}
          <span className="text-slate-400 text-3xl sm:text-4xl">%</span>
        </span>
      </div>
    </div>
  );
}
