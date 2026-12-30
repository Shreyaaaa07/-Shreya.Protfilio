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
            <p className="text-sm text-slate-400 mb-2">
              What I do
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-slate-50">
              Core <span className="italic text-slate-300">disciplines</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-400">
            Hover or click any discipline to inspect architecture capabilities and the production
            tools I reach for daily.
          </p>
        </div>

        {/* Interactive 3-column deck */}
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
                data-cursor="Open"
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 sm:p-8 transition-colors duration-300 ${
                  isActive
                    ? "border-white/25 bg-white/[0.04]"
                    : "border-white/10 bg-white/[0.015] hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-end mb-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-slate-300">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-50">
                    {domain.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-400">
                    {domain.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
                    {domain.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {domain.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {domain.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300"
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
