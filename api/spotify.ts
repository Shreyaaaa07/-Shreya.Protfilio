// Optional serverless endpoint for live Spotify "Now Playing" data.
// Deploy on Vercel / any platform supporting standard Web Request/Response handlers,
// then set VITE_SPOTIFY_API_URL=/api/spotify in your frontend environment.
//
// Required server environment variables (never expose these with VITE_ prefix):
//   SPOTIFY_CLIENT_ID
//   SPOTIFY_CLIENT_SECRET
//   SPOTIFY_REFRESH_TOKEN

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";

interface SpotifyTokenResponse {
  access_token?: string;
  error?: string;
  error_description?: string;
}

interface SpotifyNowPlayingResponse {
  is_playing?: boolean;
  progress_ms?: number;
  item?: {
    id?: string;
    name?: string;
    duration_ms?: number;
    external_urls?: { spotify?: string };
    artists?: { name: string }[];
    album?: {
      name?: string;
      images?: { url: string; width?: number; height?: number }[];
    };
  } | null;
}

function getEnv(key: string): string {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return (proc?.env?.[key] ?? "").trim();
}

function jsonResponse(body: unknown, status = 200, cacheSeconds = 15): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control":
        status === 200
          ? `s-maxage=${cacheSeconds}, stale-while-revalidate=${cacheSeconds * 2}`
          : "no-store",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
    },
  });
}

async function getAccessToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string
): Promise<string> {
  const credentials = btoa(`${clientId}:${clientSecret}`);
  const params = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
  });

  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  const data = (await res.json()) as SpotifyTokenResponse;
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || data.error || "Failed to refresh Spotify token");
  }

  return data.access_token;
}

export async function GET(request?: Request): Promise<Response> {
  if (request?.method === "OPTIONS") {
    return jsonResponse({}, 204, 0);
  }

  const clientId = getEnv("SPOTIFY_CLIENT_ID");
  const clientSecret = getEnv("SPOTIFY_CLIENT_SECRET");
  const refreshToken = getEnv("SPOTIFY_REFRESH_TOKEN");

  if (!clientId || !clientSecret || !refreshToken) {
    return jsonResponse(
      {
        ok: false,
        offline: true,
        error: "Spotify API credentials are not configured on the server.",
      },
      503,
      0
    );
  }

  try {
    const accessToken = await getAccessToken(clientId, clientSecret, refreshToken);
    const res = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (res.status === 204 || res.status === 202) {
      return jsonResponse({ ok: true, isPlaying: false, track: null });
    }

    if (!res.ok) {
      return jsonResponse(
        {
          ok: false,
          offline: true,
          error: `Spotify API responded with HTTP ${res.status}`,
        },
        502,
        0
      );
    }

    const payload = (await res.json()) as SpotifyNowPlayingResponse;
    const item = payload.item;

    if (!item || !item.id || !item.name) {
      return jsonResponse({ ok: true, isPlaying: false, track: null });
    }

    const now = Date.now();
    const progressMs = Math.max(0, payload.progress_ms ?? 0);
    const durationMs = Math.max(1, item.duration_ms ?? 1);

    return jsonResponse({
      ok: true,
      isPlaying: Boolean(payload.is_playing),
      track: {
        id: item.id,
        title: item.name,
        artist: (item.artists ?? []).map((a) => a.name).join(", ") || "Unknown artist",
        album: item.album?.name ?? "",
        albumArtUrl: item.album?.images?.[0]?.url ?? "",
        trackUrl: item.external_urls?.spotify ?? `https://open.spotify.com/track/${item.id}`,
        startedAtMs: now - progressMs,
        endsAtMs: now - progressMs + durationMs,
      },
    });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        offline: true,
        error: err instanceof Error ? err.message : "Spotify lookup failed",
      },
      502,
      0
    );
  }
}

export default { fetch: GET };
