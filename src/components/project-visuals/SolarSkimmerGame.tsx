import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, Gamepad2, RotateCcw } from "lucide-react";

const GAME_URL = `${import.meta.env.BASE_URL}games/solar-skimmer/index.html`;

export function SolarSkimmerGame() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const [frameHeight, setFrameHeight] = useState(410);
  const [reloadKey, setReloadKey] = useState(0);

  const measureGame = useCallback(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    try {
      const doc = iframe.contentDocument;
      if (!doc) return;

      doc.body.style.minHeight = "0";
      const shell = doc.querySelector(".shell") as HTMLElement | null;
      const bodyStyle = doc.defaultView?.getComputedStyle(doc.body);
      const padTop = parseFloat(bodyStyle?.paddingTop || "16") || 16;
      const padBottom = parseFloat(bodyStyle?.paddingBottom || "16") || 16;

      if (shell) {
        const nextHeight = Math.ceil(shell.getBoundingClientRect().height + padTop + padBottom);
        if (nextHeight > 180) {
          setFrameHeight(nextHeight);
        }
      } else {
        const fallbackHeight = Math.ceil(doc.documentElement.scrollHeight);
        if (fallbackHeight > 180) {
          setFrameHeight(fallbackHeight);
        }
      }
    } catch {
      // Cross-origin safety fallback
    }
  }, []);

  const handleLoad = useCallback(() => {
    observerRef.current?.disconnect();
    const iframe = iframeRef.current;
    if (!iframe) return;

    measureGame();

    try {
      const doc = iframe.contentDocument;
      const shell = doc?.querySelector(".shell");
      if (doc && shell && typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(() => measureGame());
        ro.observe(shell);
        observerRef.current = ro;
      }
    } catch {
      // Ignore if sandboxed
    }
  }, [measureGame]);

  useEffect(() => {
    const onResize = () => measureGame();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      observerRef.current?.disconnect();
    };
  }, [measureGame]);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#181424]">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#07090e]/85 px-4 py-2.5 text-xs">
        <span className="inline-flex items-center gap-2 text-slate-300">
          <Gamepad2 className="h-3.5 w-3.5 text-slate-400" />
          <span>Playable game · Solar Skimmer</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="inline-flex items-center gap-1 rounded-full border border-teal-300/35 px-2.5 py-1 text-[11px] text-teal-300 transition-colors hover:border-teal-300/65 hover:text-teal-200"
            title="Reload game"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reload</span>
          </button>
          <a
            href={GAME_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-teal-300/35 px-2.5 py-1 text-[11px] text-teal-300 transition-colors hover:border-teal-300/65 hover:text-teal-200"
            title="Open Solar Skimmer in full screen"
          >
            <span>Fullscreen</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Embedded Game Iframe */}
      <div className="w-full overflow-hidden bg-[#181424]">
        <iframe
          key={reloadKey}
          ref={iframeRef}
          src={GAME_URL}
          title="Solar Skimmer — Playable 2D Endless Runner"
          onLoad={handleLoad}
          scrolling="no"
          style={{ height: `${frameHeight}px` }}
          className="block w-full border-0 bg-[#181424] transition-[height] duration-150"
          allow="fullscreen"
        />
      </div>

      {/* Hint bar */}
      <p className="border-t border-white/10 bg-[#07090e]/85 px-4 py-2 text-center text-xs text-slate-400">
        Click inside game to play · Space / ↑ Boost · Hold ↓ Duck / Dive
      </p>
    </div>
  );
}
