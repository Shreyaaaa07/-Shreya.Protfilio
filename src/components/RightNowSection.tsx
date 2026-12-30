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
import {
  fetchLanyardPresence,
  fetchSpotifyNowPlaying,
  isValidDiscordSnowflake,
  lanyardSpotifyToTrack,
  type LanyardData,
  type LiveSpotifyTrack,
} from "../services/liveStatus";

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
  const rawDiscordId = PROFILE.discordId.trim();
  const hasInvalidDiscordId = Boolean(rawDiscordId) && !isValidDiscordSnowflake(rawDiscordId);
  const validDiscordId = isValidDiscordSnowflake(rawDiscordId) ? rawDiscordId : "";
  const spotifyApiUrl = PROFILE.spotifyApiUrl.trim();

  const [presence, setPresence] = useState<LanyardData | null>(null);
  const [lanyardState, setLanyardState] = useState<
    "unconfigured" | "invalid_id" | "loading" | "online" | "offline"
  >(
    hasInvalidDiscordId
      ? "invalid_id"
      : validDiscordId
      ? "loading"
      : "unconfigured"
  );

  const [apiSpotifyTrack, setApiSpotifyTrack] = useState<LiveSpotifyTrack | null>(null);
  const [apiSpotifyState, setApiSpotifyState] = useState<
    "unused" | "loading" | "playing" | "idle" | "offline"
  >(spotifyApiUrl ? "loading" : "unused");

  const [nowMs, setNowMs] = useState(() => Date.now());

  // Tick every second for live IST clock & Spotify progress bar
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const refreshPresence = useCallback(
    async (signal?: AbortSignal) => {
      if (hasInvalidDiscordId) {
        setPresence(null);
        setLanyardState("invalid_id");
        return;
      }
      if (!validDiscordId) {
        setPresence(null);
        setLanyardState("unconfigured");
        return;
      }

      try {
        const data = await fetchLanyardPresence(validDiscordId, signal);
        setPresence(data);
        setLanyardState("online");
      } catch (err) {
        if ((err as DOMException)?.name === "AbortError") return;
        setPresence(null);
        setLanyardState("offline");
      }
    },
    [validDiscordId, hasInvalidDiscordId]
  );

  const refreshSpotifyApi = useCallback(
    async (signal?: AbortSignal) => {
      if (!spotifyApiUrl) {
        setApiSpotifyTrack(null);
        setApiSpotifyState("unused");
        return;
      }

      try {
        const result = await fetchSpotifyNowPlaying(spotifyApiUrl, signal);
        if (result.isPlaying && result.track) {
          setApiSpotifyTrack(result.track);
          setApiSpotifyState("playing");
        } else {
          setApiSpotifyTrack(null);
          setApiSpotifyState("idle");
        }
      } catch (err) {
        if ((err as DOMException)?.name === "AbortError") return;
        setApiSpotifyTrack(null);
        setApiSpotifyState("offline");
      }
    },
    [spotifyApiUrl]
  );

  const refreshAll = useCallback(() => {
    refreshPresence();
    refreshSpotifyApi();
  }, [refreshPresence, refreshSpotifyApi]);

  useEffect(() => {
    if (!validDiscordId && !spotifyApiUrl) return;
    const controller = new AbortController();
    refreshPresence(controller.signal);
    refreshSpotifyApi(controller.signal);

    const poll = window.setInterval(() => {
      refreshPresence();
      refreshSpotifyApi();
    }, 30_000);

    return () => {
      controller.abort();
      window.clearInterval(poll);
    };
  }, [validDiscordId, spotifyApiUrl, refreshPresence, refreshSpotifyApi]);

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

  // Choose live Spotify source: dedicated backend API first, else Lanyard
  const liveTrack: LiveSpotifyTrack | null = useMemo(() => {
    if (spotifyApiUrl && apiSpotifyState === "playing" && apiSpotifyTrack) {
      return apiSpotifyTrack;
    }
    if (presence?.listening_to_spotify && presence.spotify) {
      return lanyardSpotifyToTrack(presence.spotify);
    }
    return null;
  }, [spotifyApiUrl, apiSpotifyState, apiSpotifyTrack, presence]);

  const spotifyProgress = useMemo(() => {
    if (!liveTrack) return null;
    const duration = Math.max(1, liveTrack.endsAtMs - liveTrack.startedAtMs);
    const elapsed = Math.min(duration, Math.max(0, nowMs - liveTrack.startedAtMs));
    const percent = Math.min(100, Math.max(0, (elapsed / duration) * 100));
    return { elapsed, duration, percent };
  }, [liveTrack, nowMs]);

  const spotifyIsConnected =
    apiSpotifyState === "playing" ||
    apiSpotifyState === "idle" ||
    lanyardState === "online";

  const spotifyIsLoading =
    apiSpotifyState === "loading" || lanyardState === "loading";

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

          {(validDiscordId || spotifyApiUrl) && (
            <button
              type="button"
              onClick={refreshAll}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-teal-300/50 hover:text-teal-200"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${
                  spotifyIsLoading ? "animate-spin text-teal-300" : ""
                }`}
              />
              <span>Refresh presence</span>
            </button>
          )}
        </div>

        {/* 3 Live Status Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {/* Card 1: Spotify */}
          <div className="flex min-h-[220px] flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl transition-colors hover:border-teal-300/30">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300">
                <Music className="h-3.5 w-3.5" />
                Spotify
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                  liveTrack
                    ? "border-teal-300/35 bg-teal-300/10 text-teal-200"
                    : "border-white/10 bg-white/[0.04] text-slate-400"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    liveTrack ? "bg-teal-300 animate-pulse" : "bg-slate-500"
                  }`}
                />
                {liveTrack ? "Playing" : "Offline"}
              </span>
            </div>

            {liveTrack && spotifyProgress ? (
              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3.5">
                  {liveTrack.albumArtUrl ? (
                    <img
                      src={liveTrack.albumArtUrl}
                      alt={`${liveTrack.album} cover`}
                      className="h-14 w-14 shrink-0 rounded-xl border border-white/10 object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-teal-300">
                      <Disc3 className="h-6 w-6" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <a
                      href={liveTrack.trackUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex max-w-full items-center gap-1 font-display text-base font-semibold text-slate-50 hover:text-teal-200"
                    >
                      <span className="truncate">{liveTrack.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
                    </a>
                    <p className="truncate text-xs text-slate-300">{liveTrack.artist}</p>
                    {liveTrack.album && (
                      <p className="truncate font-mono text-[10px] text-slate-500">
                        {liveTrack.album}
                      </p>
                    )}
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
              <div className="mt-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-slate-400">
                    {spotifyIsConnected ? (
                      <Disc3 className="h-5 w-5" />
                    ) : (
                      <WifiOff className="h-5 w-5" />
                    )}
                    <p className="font-display text-lg font-semibold text-slate-200">
                      {spotifyIsLoading
                        ? "Connecting…"
                        : spotifyIsConnected
                        ? "Not listening right now"
                        : "Spotify Offline"}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500">
                    {spotifyIsConnected
                      ? "When a track is playing on Spotify, it appears here live."
                      : "Live playback activates once your numeric Discord ID is connected via Lanyard or the Spotify backend is configured."}
                  </p>
                </div>

                {PROFILE.spotifyUrl && (
                  <a
                    href={PROFILE.spotifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-300/10 px-3.5 py-1.5 font-mono text-[11px] text-teal-200 transition-colors hover:border-teal-300/60 hover:bg-teal-300/20"
                  >
                    <span>Open Spotify Profile</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Card 2: Discord */}
          <div className="flex min-h-[220px] flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl transition-colors hover:border-teal-300/30">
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
                        {[currentActivity.details, currentActivity.state]
                          .filter(Boolean)
                          .join(" · ")}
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
              <div className="mt-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-slate-400">
                    <WifiOff className="h-5 w-5" />
                    <p className="font-display text-lg font-semibold text-slate-200">
                      {lanyardState === "loading" ? "Connecting…" : "Discord Offline"}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-500">
                    {lanyardState === "invalid_id"
                      ? "Lanyard requires your 17–20 digit numeric User ID, not your username."
                      : lanyardState === "unconfigured"
                      ? "Add your numeric Discord User ID (and join the Lanyard server) to stream live status."
                      : "Unable to load live presence from Lanyard right now."}
                  </p>
                </div>

                {PROFILE.discordHandle && (
                  <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
                    @{PROFILE.discordHandle}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Card 3: Local Time (IST) */}
          <div className="flex min-h-[220px] flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl transition-colors hover:border-teal-300/30">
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
