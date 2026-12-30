import { useState } from "react";
import { Film, ExternalLink, Gamepad2, WifiOff } from "lucide-react";

interface ProjectVideoVisualProps {
  title: string;
  videoUrl: string;
  onBackToGame?: () => void;
}

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url, window.location.origin);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtube.com" || host === "m.youtube.com") {
      const videoId = parsed.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}?rel=0`;
      if (parsed.pathname.startsWith("/embed/")) return url;
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/shorts/")[1]?.split("/")[0];
        if (id) return `https://www.youtube.com/embed/${id}?rel=0`;
      }
    }

    if (host === "youtu.be") {
      const id = parsed.pathname.replace("/", "").split("/")[0];
      if (id) return `https://www.youtube.com/embed/${id}?rel=0`;
    }

    if (host === "vimeo.com") {
      const id = parsed.pathname.replace("/", "").split("/")[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }

    if (host === "loom.com" && parsed.pathname.includes("/share/")) {
      return url.replace("/share/", "/embed/");
    }

    return null;
  } catch {
    return null;
  }
}

export function ProjectVideoVisual({
  title,
  videoUrl,
  onBackToGame,
}: ProjectVideoVisualProps) {
  const [failed, setFailed] = useState(false);
  const embedUrl = getEmbedUrl(videoUrl);

  return (
    <div className="relative flex h-full min-h-[340px] w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#080d16]">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#07090e]/85 px-4 py-2.5 font-mono text-[11px]">
        <span className="inline-flex items-center gap-2 text-teal-300">
          <Film className="h-3.5 w-3.5" />
          <span className="truncate max-w-[200px] sm:max-w-none">
            DEMO VIDEO · {title.toUpperCase()}
          </span>
        </span>
        <div className="flex items-center gap-2">
          {onBackToGame && (
            <button
              type="button"
              onClick={onBackToGame}
              className="inline-flex items-center gap-1 rounded-full border border-teal-300/35 bg-teal-300/10 px-2.5 py-1 text-[10px] text-teal-200 transition-colors hover:border-teal-300/60 hover:bg-teal-300/20"
            >
              <Gamepad2 className="h-3 w-3" />
              <span>Play Game</span>
            </button>
          )}
          <a
            href={videoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-slate-300 transition-colors hover:border-teal-300/40 hover:text-teal-200"
          >
            <span>Open</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Media Area */}
      <div className="relative flex flex-1 items-center justify-center bg-black/70">
        {failed ? (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
            <WifiOff className="h-6 w-6 text-slate-500" />
            <p className="font-display text-base font-semibold text-slate-200">
              Video unavailable
            </p>
            <p className="max-w-sm text-xs text-slate-400">
              The video could not be loaded right now. You can try opening it directly.
            </p>
            <a
              href={videoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-teal-300/35 bg-teal-300/10 px-4 py-1.5 font-mono text-[11px] text-teal-200 hover:bg-teal-300/20"
            >
              <span>Open video link</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        ) : embedUrl ? (
          <iframe
            src={embedUrl}
            title={`${title} demo video`}
            className="aspect-video h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <video
            src={videoUrl}
            controls
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
            className="aspect-video max-h-[420px] w-full bg-black object-contain"
          >
            Your browser does not support video playback.
          </video>
        )}
      </div>
    </div>
  );
}
