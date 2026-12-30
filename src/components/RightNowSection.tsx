import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Clock,
  Disc3,
  ExternalLink,
  MessageSquare,
  Moon,
  Music,
  RefreshCw,
  Sun,
  WifiOff,
} from "lucide-react";
import { PROFILE } from "../data/profile";

interface LanyardSpotify {
  track_id: string;
  timestamps: {
    start: number;
    end: number;
  };
  song: string;
  artist: string;
  album: string;
  album_art_url: string;
}

interface LanyardActivity {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
}

interface LanyardData {
  discord_user: {
    id: string;
    username: string;
    avatar: string | null;
    global_name?: string | null;
    display_name?: string | null;
  };
  discord_status: "online" | "idle" | "dnd" | "offline";
  activities: LanyardActivity[];
  active_on_discord_desktop?: boolean;
  active_on_discord_mobile?: boolean;
  active_on_discord_web?: boolean;
  listening_to_spotify: boolean;
  spotify: LanyardSpotify | null;
}

const STATUS_META: Record<
  LanyardData["discord_status"],
  { label: string; dot: string; text: string; ring: string }
> = {
  online: {
    label: "Online",
    dot: "bg-teal-300",
    text: "text-teal-300",
    ring: "border-teal-300/35 bg-teal-300/10",
  },
  idle: {
    label: "Idle",
    dot: "bg-amber-300",
    text: "text-amber-300",
    ring: "border-amber-300/35 bg-amber-300/10",
  },
  dnd: {
    label: "Do Not Disturb",
    dot: "bg-rose-400",
    text: "text-rose-300",
    ring: "border-rose-400/35 bg-rose-400/10",
  },
  offline: {
    label: "Offline",
    dot: "bg-slate-500",
    text: "text-slate-400",
    ring: "border-white/10 bg-white/[0.04]",
  },
};

function formatDuration(ms: number): string {
  const clamped = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function RightNowSection() {
  const discordId = PROFILE.discordId.trim();

  const [presence, setPresence] = useState<LanyardData | null>(null);
  const [lanyardState, setLanyardState] = useState<
    "unconfigured" | "loading" | "online" | "offline"
  >(discordId ? "loading" : "unconfigured");
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Tick every second for live IST clock & Spotify progress bar
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const fetchLanyard = useCallback(
    async (signal?: AbortSignal) => {
      if (!discordId) {
        setPresence(null);
        setLanyardState("unconfigured");
        return;
      }

      try {
        const res = await fetch(
          `https://api.lanyard.rest/v1/users/${encodeURIComponent(discordId)}`,
          { signal }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as { success?: boolean; data?: LanyardData };
        if (!json.success || !json.data) {
          throw new Error("Lanyard user unavailable");
        }
        setPresence(json.data);
        setLanyardState("online");
      } catch (err) {
        if ((err as DOMException)?.name === "AbortError") return;
        setPresence(null);
        setLanyardState("offline");
      }
    },
    [discordId]
  );

  useEffect(() => {
    if (!discordId) return;
    const controller = new AbortController();
    fetchLanyard(controller.signal);

    const poll = window.setInterval(() => fetchLanyard(), 30_000);
    return () => {
      controller.abort();
      window.clearInterval(poll);
    };
  }, [discordId, fetchLanyard]);

  // Real IST time computations
  const ist = useMemo(() => {
    const d = new Date(nowMs);
    const time = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(d);

    const date = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(d);

    const hour24 = Number(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        hour12: false,
      }).format(d)
    );

    const isDay = hour24 >= 6 && hour24 < 18;
    return { time, date, isDay };
  }, [nowMs]);

  const spotify = presence?.listening_to_spotify ? presence.spotify : null;
  const spotifyProgress = useMemo(() => {
    if (!spotify) return null;
    const duration = Math.max(1, spotify.timestamps.end - spotify.timestamps.start);
    const elapsed = Math.min(duration, Math.max(0, nowMs - spotify.timestamps.start));
    const percent = Math.min(100, Math.max(0, (elapsed / duration) * 100));
    return { elapsed, duration, percent };
  }, [spotify, nowMs]);

  const customStatus = presence?.activities?.find((a) => a.type === 4 && a.state);
  const currentActivity = presence?.activities?.find(
    (a) => a.type !== 4 && a.name.toLowerCase() !== "spotify"
  );

  const statusMeta = presence ? STATUS_META[presence.discord_status] : STATUS_META.offline;
  const avatarUrl =
    presence?.discord_user?.avatar && presence.discord_user.id
      ? `https://cdn.discordapp.com/avatars/${presence.discord_user.id}/${presence.discord_user.avatar}.png?size=96`
      : null;

  return (
    <section
      id="now"
      className="relative px-5 pb-24 pt-6 sm:px-8 lg:px-14 lg:pb-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-teal-300 mb-3">
              07 / Live Presence
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50">
              Right <span className="text-gradient-accent">Now</span>
            </h2>
          </div>

          {discordId && (
            <button
              type="button"
              onClick={() => fetchLanyard()}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-teal-300/50 hover:text-teal-200"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${lanyardState === "loading" ? "animate-spin text-teal-300" : ""}`}
              />
              <span>Refresh presence</span>
            </button>
          )}
        </div>

        {/* 3 Live Status Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {/* Card 1: Spotify */}
          <div className="flex min-h-[210px] flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl transition-colors hover:border-teal-300/30">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300">
                <Music className="h-3.5 w-3.5" />
                Spotify
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                  spotify
                    ? "border-teal-300/35 bg-teal-300/10 text-teal-200"
                    : "border-white/10 bg-white/[0.04] text-slate-400"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    spotify ? "bg-teal-300 animate-pulse" : "bg-slate-500"
                  }`}
                />
                {spotify ? "Playing" : "Offline"}
              </span>
            </div>

            {spotify && spotifyProgress ? (
              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={spotify.album_art_url}
                    alt={`${spotify.album} cover`}
                    className="h-14 w-14 shrink-0 rounded-xl border border-white/10 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <a
                      href={`https://open.spotify.com/track/${spotify.track_id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex max-w-full items-center gap-1 font-display text-base font-semibold text-slate-50 hover:text-teal-200"
                    >
                      <span className="truncate">{spotify.song}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
                    </a>
                    <p className="truncate text-xs text-slate-300">{spotify.artist}</p>
                    <p className="truncate font-mono text-[10px] text-slate-500">
                      {spotify.album}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-teal-300 transition-all duration-1000 linear"
                      style={{ width: `${spotifyProgress.percent}%` }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-500 tabular-nums">
                    <span>{formatDuration(spotifyProgress.elapsed)}</span>
                    <span>{formatDuration(spotifyProgress.duration)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 flex flex-col gap-2">
                <div className="flex items-center gap-2.5 text-slate-400">
                  {lanyardState === "online" ? (
                    <Disc3 className="h-5 w-5" />
                  ) : (
                    <WifiOff className="h-5 w-5" />
                  )}
                  <p className="font-display text-lg font-semibold text-slate-200">
                    {lanyardState === "loading"
                      ? "Connecting…"
                      : lanyardState === "online"
                      ? "Not listening right now"
                      : "Spotify Offline"}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-slate-500">
                  {lanyardState === "unconfigured"
                    ? "Connect your Discord ID for Lanyard to display live Spotify playback."
                    : lanyardState === "offline"
                    ? "Lanyard presence could not be reached right now."
                    : "When a track is playing on Spotify, it appears here live."}
                </p>
              </div>
            )}
          </div>

          {/* Card 2: Discord */}
          <div className="flex min-h-[210px] flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl transition-colors hover:border-teal-300/30">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300">
                <MessageSquare className="h-3.5 w-3.5" />
                Discord
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${statusMeta.ring} ${statusMeta.text}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dot}`} />
                {lanyardState === "online" ? statusMeta.label : "Offline"}
              </span>
            </div>

            {lanyardState === "online" && presence ? (
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3.5">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={presence.discord_user.username}
                      className="h-12 w-12 shrink-0 rounded-full border border-white/15 object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] font-display text-sm font-bold text-teal-300">
                      {PROFILE.monogram}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-semibold text-slate-50">
                      {presence.discord_user.global_name ||
                        presence.discord_user.display_name ||
                        presence.discord_user.username}
                    </p>
                    <p className="truncate font-mono text-xs text-slate-400">
                      @{presence.discord_user.username}
                    </p>
                  </div>
                </div>

                {customStatus?.state && (
                  <p className="rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-xs text-slate-300">
                    {customStatus.state}
                  </p>
                )}

                {currentActivity && (
                  <div className="text-xs text-slate-400">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-300">
                      Active in {currentActivity.name}
                    </p>
                    {(currentActivity.details || currentActivity.state) && (
                      <p className="mt-0.5 truncate text-slate-300">
                        {[currentActivity.details, currentActivity.state].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                )}

                {(presence.active_on_discord_desktop ||
                  presence.active_on_discord_mobile ||
                  presence.active_on_discord_web) && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {presence.active_on_discord_desktop && (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                        Desktop
                      </span>
                    )}
                    {presence.active_on_discord_mobile && (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                        Mobile
                      </span>
                    )}
                    {presence.active_on_discord_web && (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                        Web
                      </span>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-6 flex flex-col gap-2">
                <div className="flex items-center gap-2.5 text-slate-400">
                  <WifiOff className="h-5 w-5" />
                  <p className="font-display text-lg font-semibold text-slate-200">
                    {lanyardState === "loading" ? "Connecting…" : "Discord Offline"}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-slate-500">
                  {lanyardState === "unconfigured"
                    ? "Add your Discord ID to enable live Discord status via the Lanyard API."
                    : "Unable to load live presence from Lanyard right now."}
                </p>
              </div>
            )}
          </div>

          {/* Card 3: Local Time (IST) */}
          <div className="flex min-h-[210px] flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl transition-colors hover:border-teal-300/30">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300">
                <Clock className="h-3.5 w-3.5" />
                Local Time
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-300">
                {ist.isDay ? (
                  <Sun className="h-3 w-3 text-amber-300" />
                ) : (
                  <Moon className="h-3 w-3 text-teal-300" />
                )}
                <span>IST · UTC+5:30</span>
              </span>
            </div>

            <div className="mt-6 space-y-2">
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 tabular-nums uppercase">
                {ist.time}
              </p>
              <p className="font-mono text-xs text-slate-400">{ist.date}</p>
            </div>

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
              {PROFILE.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
