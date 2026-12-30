export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

export interface LanyardSpotify {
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

export interface LanyardActivity {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
}

export interface LanyardData {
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

export interface LiveSpotifyTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumArtUrl: string;
  trackUrl: string;
  startedAtMs: number;
  endsAtMs: number;
}

export function isValidDiscordSnowflake(value: string): boolean {
  return /^\d{15,22}$/.test(value.trim());
}

export function lanyardSpotifyToTrack(spotify: LanyardSpotify): LiveSpotifyTrack {
  return {
    id: spotify.track_id,
    title: spotify.song,
    artist: spotify.artist,
    album: spotify.album,
    albumArtUrl: spotify.album_art_url,
    trackUrl: `https://open.spotify.com/track/${spotify.track_id}`,
    startedAtMs: spotify.timestamps.start,
    endsAtMs: spotify.timestamps.end,
  };
}

export async function fetchGitHubContributions(
  username: string,
  signal?: AbortSignal
): Promise<{ contributions: ContributionDay[]; lastYearTotal?: number }> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    { signal }
  );
  if (!res.ok) {
    throw new Error(`GitHub contributions API returned HTTP ${res.status}`);
  }
  const json = (await res.json()) as ContributionResponse;
  if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
    throw new Error("Empty contribution data");
  }
  return {
    contributions: json.contributions,
    lastYearTotal: json.total?.lastYear,
  };
}

export async function fetchLanyardPresence(
  discordId: string,
  signal?: AbortSignal
): Promise<LanyardData> {
  if (!isValidDiscordSnowflake(discordId)) {
    throw new Error("Discord User ID must be a 15-22 digit numeric ID (not a username).");
  }
  const res = await fetch(
    `https://api.lanyard.rest/v1/users/${encodeURIComponent(discordId.trim())}`,
    { signal }
  );
  if (!res.ok) {
    throw new Error(`Lanyard API returned HTTP ${res.status}`);
  }
  const json = (await res.json()) as { success?: boolean; data?: LanyardData };
  if (!json.success || !json.data) {
    throw new Error("Discord user is not tracked by Lanyard yet.");
  }
  return json.data;
}

export async function fetchSpotifyNowPlaying(
  endpointUrl: string,
  signal?: AbortSignal
): Promise<{ isPlaying: boolean; track: LiveSpotifyTrack | null }> {
  const res = await fetch(endpointUrl, { signal });
  if (!res.ok) {
    throw new Error(`Spotify backend returned HTTP ${res.status}`);
  }
  const json = (await res.json()) as {
    ok?: boolean;
    isPlaying?: boolean;
    track?: LiveSpotifyTrack | null;
  };
  if (!json.ok) {
    throw new Error("Spotify backend is offline.");
  }
  return {
    isPlaying: Boolean(json.isPlaying && json.track),
    track: json.track ?? null,
  };
}
