import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Flame, Github, RefreshCw, WifiOff } from "lucide-react";
import { PROFILE } from "../data/profile";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-white/[0.045] border-white/[0.06]",
  1: "bg-teal-900/75 border-teal-800/60",
  2: "bg-teal-600/75 border-teal-500/45",
  3: "bg-teal-400/80 border-teal-300/50",
  4: "bg-teal-300 border-teal-200 shadow-[0_0_8px_rgba(94,234,212,0.42)]",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDateLabel(dateStr: string): string {
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3) return dateStr;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function computeStats(days: ContributionDay[], apiTotal?: number) {
  const total =
    typeof apiTotal === "number"
      ? apiTotal
      : days.reduce((sum, d) => sum + d.count, 0);

  let activeDays = 0;
  let longestStreak = 0;
  let run = 0;

  for (const d of days) {
    if (d.count > 0) {
      activeDays++;
      run++;
      if (run > longestStreak) longestStreak = run;
    } else {
      run = 0;
    }
  }

  // Current streak counting backwards from most recent day (allow today to be 0 if yesterday was active)
  let currentStreak = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) {
    idx--;
  }
  while (idx >= 0 && days[idx].count > 0) {
    currentStreak++;
    idx--;
  }

  return { total, activeDays, longestStreak, currentStreak };
}

export function ActivitySection() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [apiTotal, setApiTotal] = useState<number | undefined>(undefined);
  const [status, setStatus] = useState<"loading" | "ready" | "offline">("loading");
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  const fetchContributions = useCallback(async (signal?: AbortSignal) => {
    setStatus("loading");
    try {
      const res = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
          PROFILE.githubUsername
        )}?y=last`,
        { signal }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as ContributionResponse;
      if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
        throw new Error("Empty contribution data");
      }
      setDays(json.contributions);
      setApiTotal(json.total?.lastYear);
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
    fetchContributions(controller.signal);
    return () => controller.abort();
  }, [fetchContributions]);

  const { weeks, monthLabels, stats } = useMemo(() => {
    const groupedWeeks: (ContributionDay | null)[][] = [];
    const labels: { index: number; label: string }[] = [];

    if (days.length > 0) {
      const firstParts = days[0].date.split("-").map(Number);
      const firstDate = new Date(firstParts[0], firstParts[1] - 1, firstParts[2]);
      const padStart = firstDate.getDay(); // 0 = Sun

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

    return {
      weeks: groupedWeeks,
      monthLabels: labels,
      stats: computeStats(days, apiTotal),
    };
  }, [days, apiTotal]);

  return (
    <section
      id="activity"
      className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-teal-300 mb-3">
              06 / Open Source
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50">
              GitHub <span className="text-gradient-accent">Activity</span>
            </h2>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-teal-300/50 hover:text-teal-200"
          >
            <Github className="h-3.5 w-3.5 text-teal-300" />
            <span>{PROFILE.githubHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>
        </div>

        {/* Heatmap Container */}
        <div className="rounded-[28px] border border-white/10 bg-white/[0.025] p-6 sm:p-8 backdrop-blur-xl">
          {status === "loading" && (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <RefreshCw className="h-5 w-5 animate-spin text-teal-300" />
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-slate-400">
                Loading live contribution data…
              </p>
            </div>
          )}

          {status === "offline" && (
            <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-slate-400">
                <WifiOff className="h-5 w-5" />
              </div>
              <p className="font-display text-xl font-semibold text-slate-100">
                Activity Offline
              </p>
              <p className="max-w-md text-sm text-slate-400">
                Live GitHub contributions for <span className="font-mono text-slate-300">{PROFILE.githubHandle}</span> could not be loaded right now.
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fetchContributions()}
                  className="inline-flex items-center gap-2 rounded-full border border-teal-300/40 bg-teal-300/10 px-4 py-2 font-mono text-xs text-teal-200 transition-colors hover:bg-teal-300/20"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Retry</span>
                </button>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-300 hover:border-white/30 hover:text-slate-100"
                >
                  <span>Open GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          {status === "ready" && (
            <div className="space-y-6">
              {/* Real summary stats */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    Last Year
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                    {stats.total.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-400">contributions</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    Active Days
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                    {stats.activeDays}
                  </p>
                  <p className="text-xs text-slate-400">out of {days.length}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    Longest Streak
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-teal-300 tabular-nums">
                    {stats.longestStreak}d
                  </p>
                  <p className="text-xs text-slate-400">consecutive days</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    <Flame className="h-3 w-3 text-teal-300" />
                    Current Streak
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                    {stats.currentStreak}d
                  </p>
                  <p className="text-xs text-slate-400">running now</p>
                </div>
              </div>

              {/* Scrollable heatmap */}
              <div className="overflow-x-auto pb-2">
                <div className="min-w-[740px]">
                  {/* Month labels row */}
                  <div className="mb-2 flex pl-9">
                    <div
                      className="grid flex-1 gap-[4px]"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((_, weekIdx) => {
                        const labelObj = monthLabels.find((m) => m.index === weekIdx);
                        return (
                          <div
                            key={weekIdx}
                            className="font-mono text-[10px] text-slate-500 leading-none overflow-visible whitespace-nowrap"
                          >
                            {labelObj ? labelObj.label : ""}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Grid with day-of-week labels */}
                  <div className="flex gap-2">
                    <div className="flex w-7 shrink-0 flex-col justify-between py-[2px] font-mono text-[9px] text-slate-500">
                      <span>Sun</span>
                      <span>Tue</span>
                      <span>Thu</span>
                      <span>Sat</span>
                    </div>

                    <div
                      className="grid flex-1 gap-[4px]"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((week, weekIdx) => (
                        <div key={weekIdx} className="grid grid-rows-7 gap-[4px]">
                          {week.map((day, dayIdx) =>
                            day ? (
                              <button
                                key={day.date}
                                type="button"
                                onMouseEnter={() => setHovered(day)}
                                onFocus={() => setHovered(day)}
                                onMouseLeave={() => setHovered(null)}
                                aria-label={`${day.count} contributions on ${formatDateLabel(day.date)}`}
                                className={`aspect-square w-full rounded-[3px] border transition-transform hover:scale-125 focus:scale-125 focus:outline-none focus:ring-1 focus:ring-teal-300 ${LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]}`}
                              />
                            ) : (
                              <div key={`pad-${weekIdx}-${dayIdx}`} className="aspect-square w-full" />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer: hover readout & legend */}
              <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-xs text-slate-400">
                  {hovered ? (
                    <>
                      <span className="font-semibold text-teal-300">
                        {hovered.count} {hovered.count === 1 ? "contribution" : "contributions"}
                      </span>{" "}
                      on {formatDateLabel(hovered.date)}
                    </>
                  ) : (
                    <span>Hover or focus any square to inspect daily contributions</span>
                  )}
                </p>

                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`h-3 w-3 rounded-[3px] border ${LEVEL_CLASSES[lvl]}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
