import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Github, RefreshCw, WifiOff } from "lucide-react";
import { PROFILE } from "../data/profile";
import {
  fetchGitHubContributions,
  type ContributionDay,
} from "../services/liveStatus";

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-white/[0.05] border-white/[0.04]",
  1: "bg-teal-900/75 border-teal-800/50",
  2: "bg-teal-600/75 border-teal-500/40",
  3: "bg-teal-400/80 border-teal-300/45",
  4: "bg-teal-300 border-teal-200 shadow-[0_0_6px_rgba(94,234,212,0.4)]",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDateLabel(dateStr: string): string {
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3) return dateStr;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function ActivitySection() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [apiTotal, setApiTotal] = useState<number | undefined>(undefined);
  const [status, setStatus] = useState<"loading" | "ready" | "offline">("loading");
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  const loadContributions = useCallback(async (signal?: AbortSignal) => {
    setStatus("loading");
    try {
      const result = await fetchGitHubContributions(PROFILE.githubUsername, signal);
      setDays(result.contributions);
      setApiTotal(result.lastYearTotal);
      setStatus("ready");
    } catch (err) {
      if ((err as DOMException)?.name === "AbortError") return;
      setDays([]);
      setApiTotal(undefined);
      setStatus("offline");
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadContributions(controller.signal);
    return () => controller.abort();
  }, [loadContributions]);

  const { weeks, monthLabels, total } = useMemo(() => {
    const groupedWeeks: (ContributionDay | null)[][] = [];
    const labels: { index: number; label: string }[] = [];

    if (days.length > 0) {
      const firstParts = days[0].date.split("-").map(Number);
      const firstDate = new Date(firstParts[0], firstParts[1] - 1, firstParts[2]);
      const padStart = firstDate.getDay();

      const padded: (ContributionDay | null)[] = [
        ...Array.from({ length: padStart }, () => null),
        ...days,
      ];

      let lastMonth = -1;
      for (let i = 0; i < padded.length; i += 7) {
        const week = padded.slice(i, i + 7);
        while (week.length < 7) week.push(null);
        groupedWeeks.push(week);

        const firstRealDay = week.find((d) => d !== null);
        if (firstRealDay) {
          const month = Number(firstRealDay.date.split("-")[1]) - 1;
          if (month !== lastMonth) {
            labels.push({ index: groupedWeeks.length - 1, label: MONTHS[month] || "" });
            lastMonth = month;
          }
        }
      }
    }

    const totalCount =
      typeof apiTotal === "number"
        ? apiTotal
        : days.reduce((sum, d) => sum + d.count, 0);

    return {
      weeks: groupedWeeks,
      monthLabels: labels,
      total: totalCount,
    };
  }, [days, apiTotal]);

  return (
    <section
      id="activity"
      className="relative px-5 py-16 sm:px-8 lg:px-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Heading on Side */}
          <div className="lg:col-span-4">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] uppercase text-teal-300 mb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
              06 / Activity
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-slate-50">
              A year of <span className="text-gradient-accent">shipping.</span>
            </h2>
          </div>

          {/* Compact Heatmap Card */}
          <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5 backdrop-blur-xl">
          {/* Top Row */}
          <div className="mb-3.5 flex items-center justify-between gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-100 transition-colors hover:text-teal-200"
            >
              <Github className="h-4 w-4 text-teal-300" />
              <span className="font-display">{PROFILE.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300" />
            </a>
            <span className="font-mono text-[10px] text-slate-500">
              Past 12 months
            </span>
          </div>

          {status === "loading" && (
            <div className="flex items-center justify-center gap-2.5 py-10 text-slate-400">
              <RefreshCw className="h-4 w-4 animate-spin text-teal-300" />
              <span className="font-mono text-[11px]">Loading GitHub activity…</span>
            </div>
          )}

          {status === "offline" && (
            <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
              <WifiOff className="h-4 w-4 text-slate-500" />
              <p className="text-xs text-slate-400">
                GitHub activity is offline right now.
              </p>
              <button
                type="button"
                onClick={() => loadContributions()}
                className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-teal-300/35 bg-teal-300/10 px-3 py-1 font-mono text-[10px] text-teal-200 hover:bg-teal-300/20"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {status === "ready" && (
            <>
              {/* Scrollable compact heatmap */}
              <div className="overflow-x-auto pb-1">
                <div className="min-w-[560px]">
                  {/* Month labels */}
                  <div className="mb-1.5 flex pl-7">
                    <div
                      className="grid flex-1 gap-[3px]"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((_, weekIdx) => {
                        const labelObj = monthLabels.find((m) => m.index === weekIdx);
                        return (
                          <div
                            key={weekIdx}
                            className="font-mono text-[9px] text-slate-500 leading-none whitespace-nowrap overflow-visible"
                          >
                            {labelObj ? labelObj.label : ""}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Day labels + Grid */}
                  <div className="flex gap-1.5">
                    <div className="flex w-5.5 shrink-0 flex-col justify-around py-[1px] font-mono text-[9px] text-slate-500 leading-none">
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>

                    <div
                      className="grid flex-1 gap-[3px]"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((week, weekIdx) => (
                        <div key={weekIdx} className="grid grid-rows-7 gap-[3px]">
                          {week.map((day, dayIdx) =>
                            day ? (
                              <button
                                key={day.date}
                                type="button"
                                onMouseEnter={() => setHovered(day)}
                                onFocus={() => setHovered(day)}
                                onMouseLeave={() => setHovered(null)}
                                aria-label={`${day.count} contributions on ${formatDateLabel(day.date)}`}
                                className={`aspect-square w-full rounded-[2px] border transition-transform hover:scale-125 focus:scale-125 focus:outline-none focus:ring-1 focus:ring-teal-300 ${LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]}`}
                              />
                            ) : (
                              <div
                                key={`pad-${weekIdx}-${dayIdx}`}
                                className="aspect-square w-full"
                              />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row: total/hover + legend */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                <p className="text-slate-400">
                  {hovered ? (
                    <>
                      <span className="font-semibold text-teal-300">
                        {hovered.count} {hovered.count === 1 ? "contribution" : "contributions"}
                      </span>{" "}
                      on {formatDateLabel(hovered.date)}
                    </>
                  ) : (
                    <>
                      <span className="font-semibold text-slate-200 tabular-nums">
                        {total.toLocaleString()}
                      </span>{" "}
                      contributions in the last year
                    </>
                  )}
                </p>

                <div className="flex items-center gap-1 text-slate-500">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`h-2.5 w-2.5 rounded-[2px] border ${LEVEL_CLASSES[lvl]}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
