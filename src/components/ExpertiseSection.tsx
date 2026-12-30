import { useState } from "react";
import { Cpu, Layers, Terminal } from "lucide-react";
import { DOMAINS } from "../data/profile";

const ICONS = [Layers, Terminal, Cpu];

export function ExpertiseSection() {
  const [activeId, setActiveId] = useState(DOMAINS[0].id);

  return (
    <section
      id="expertise"
      className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-teal-300 mb-3">
              02 / What I Do
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50">
              Core <span className="text-gradient-accent">Disciplines</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-400">
            Hover or click any discipline to inspect architecture capabilities and the production
            tools I reach for daily.
          </p>
        </div>

        {/* Interactive 3-column expanding deck */}
        <div className="grid gap-5 lg:grid-cols-3">
          {DOMAINS.map((domain, idx) => {
            const Icon = ICONS[idx];
            const isActive = activeId === domain.id;
            return (
              <div
                key={domain.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveId(domain.id)}
                onClick={() => setActiveId(domain.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(domain.id);
                  }
                }}
                data-cursor="OPEN"
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 sm:p-8 transition-all duration-500 ${
                  isActive
                    ? "border-teal-300/45 bg-gradient-to-b from-white/[0.06] to-white/[0.015] shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
              >
                {/* Decorative corner brackets */}
                <span
                  className={`pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t transition-colors ${
                    isActive ? "border-teal-300" : "border-white/20"
                  }`}
                />
                <span
                  className={`pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t transition-colors ${
                    isActive ? "border-teal-300" : "border-white/20"
                  }`}
                />
                <span
                  className={`pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l transition-colors ${
                    isActive ? "border-teal-300" : "border-white/20"
                  }`}
                />
                <span
                  className={`pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r transition-colors ${
                    isActive ? "border-teal-300" : "border-white/20"
                  }`}
                />

                {/* Ambient spotlight */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl transition-opacity duration-500 ${
                    isActive ? "opacity-30" : "opacity-0"
                  }`}
                  style={{ backgroundColor: domain.accent }}
                />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs tracking-[0.22em] text-slate-500">
                      {domain.index}
                    </span>
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-transform duration-500 group-hover:scale-110"
                      style={{ color: domain.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
                    {domain.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em]" style={{ color: domain.accent }}>
                    {domain.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
                    {domain.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {domain.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: domain.accent }}
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {domain.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-white/20"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
