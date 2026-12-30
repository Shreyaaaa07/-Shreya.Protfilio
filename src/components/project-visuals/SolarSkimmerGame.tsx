import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";

const STORAGE_KEY = "shreya-solar-skimmer-high-score";

export function SolarSkimmerGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(window.localStorage.getItem(STORAGE_KEY) || "0");
    } catch {
      return 0;
    }
  });

  const gameStateRef = useRef({
    running: false,
    score: 0,
    speed: 5.2,
    playerY: 0,
    vy: 0,
    grounded: true,
    obstacles: [] as { x: number; w: number; h: number }[],
    stars: [] as { x: number; y: number; s: number; sp: number }[],
    spawnTimer: 60,
    groundY: 220,
  });

  const startGame = () => {
    const state = gameStateRef.current;
    state.running = true;
    state.score = 0;
    state.speed = 5.4;
    state.playerY = state.groundY - 26;
    state.vy = 0;
    state.grounded = true;
    state.obstacles = [];
    state.spawnTimer = 55;
    setScore(0);
    setStatus("playing");
  };

  const jump = () => {
    const state = gameStateRef.current;
    if (!state.running) {
      startGame();
      return;
    }
    if (state.grounded) {
      state.vy = -11.4;
      state.grounded = false;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 620;
    const height = 270;
    canvas.width = width;
    canvas.height = height;

    const state = gameStateRef.current;
    state.groundY = 222;
    state.playerY = state.groundY - 26;
    state.stars = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * (state.groundY - 20),
      s: Math.random() * 1.8 + 0.6,
      sp: Math.random() * 0.7 + 0.25,
    }));

    let rafId = 0;
    let frame = 0;
    const playerX = 76;
    const playerW = 26;
    const playerH = 26;

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      frame++;

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#050914");
      sky.addColorStop(0.7, "#0b1526");
      sky.addColorStop(1, "#0f202e");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Glowing solar horizon orb
      const sun = ctx.createRadialGradient(width * 0.78, 86, 8, width * 0.78, 86, 72);
      sun.addColorStop(0, "rgba(94, 234, 212, 0.48)");
      sun.addColorStop(0.5, "rgba(34, 211, 238, 0.14)");
      sun.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = sun;
      ctx.beginPath();
      ctx.arc(width * 0.78, 86, 72, 0, Math.PI * 2);
      ctx.fill();

      // Parallax stars
      ctx.fillStyle = "rgba(226, 232, 240, 0.65)";
      state.stars.forEach((st) => {
        if (state.running) st.x -= st.sp * (state.speed * 0.35);
        if (st.x < 0) st.x = width;
        ctx.fillRect(st.x, st.y, st.s, st.s);
      });

      // Distant mountains silhouette
      ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
      ctx.beginPath();
      ctx.moveTo(0, state.groundY);
      ctx.lineTo(120, 178);
      ctx.lineTo(260, 206);
      ctx.lineTo(390, 160);
      ctx.lineTo(520, 198);
      ctx.lineTo(width, 174);
      ctx.lineTo(width, state.groundY);
      ctx.closePath();
      ctx.fill();

      // Ground neon line
      ctx.strokeStyle = "rgba(94, 234, 212, 0.65)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, state.groundY);
      ctx.lineTo(width, state.groundY);
      ctx.stroke();

      // Subtle floor grid ticks
      ctx.strokeStyle = "rgba(94, 234, 212, 0.16)";
      ctx.lineWidth = 1;
      const offset = state.running ? (frame * state.speed) % 44 : 0;
      for (let x = -offset; x < width; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, state.groundY);
        ctx.lineTo(x - 16, height);
        ctx.stroke();
      }

      if (state.running) {
        // Gravity physics
        state.vy += 0.62;
        state.playerY += state.vy;
        if (state.playerY >= state.groundY - playerH) {
          state.playerY = state.groundY - playerH;
          state.vy = 0;
          state.grounded = true;
        }

        // Score & ramp speed
        state.score += 0.16;
        state.speed = Math.min(9.5, 5.4 + state.score * 0.008);
        if (frame % 4 === 0) {
          setScore(Math.floor(state.score));
        }

        // Spawn procedural obstacles
        state.spawnTimer--;
        if (state.spawnTimer <= 0) {
          const h = 24 + Math.random() * 28;
          const w = 18 + Math.random() * 16;
          state.obstacles.push({ x: width + 20, w, h });
          state.spawnTimer = Math.max(46, Math.floor(82 - state.score * 0.06 + Math.random() * 32));
        }

        // Update obstacles & AABB collision detection
        for (let i = state.obstacles.length - 1; i >= 0; i--) {
          const ob = state.obstacles[i];
          ob.x -= state.speed;

          const hit =
            playerX + playerW - 4 > ob.x &&
            playerX + 4 < ob.x + ob.w &&
            state.playerY + playerH - 2 > state.groundY - ob.h;

          if (hit) {
            state.running = false;
            const finalScore = Math.floor(state.score);
            setScore(finalScore);
            setStatus("gameover");
            setHighScore((prev) => {
              const best = Math.max(prev, finalScore);
              try {
                window.localStorage.setItem(STORAGE_KEY, String(best));
              } catch {
                // ignore storage errors
              }
              return best;
            });
          }

          if (ob.x + ob.w < -20) {
            state.obstacles.splice(i, 1);
          }
        }
      }

      // Draw obstacles
      state.obstacles.forEach((ob) => {
        ctx.fillStyle = "rgba(129, 140, 248, 0.9)";
        ctx.shadowColor = "#818cf8";
        ctx.shadowBlur = 12;
        ctx.fillRect(ob.x, state.groundY - ob.h, ob.w, ob.h);
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(224, 231, 255, 0.65)";
        ctx.fillRect(ob.x + 2, state.groundY - ob.h + 2, ob.w - 4, 3);
      });

      // Draw player skimmer craft
      ctx.save();
      ctx.translate(playerX + playerW / 2, state.playerY + playerH / 2);
      const tilt = state.grounded ? 0 : Math.max(-0.35, Math.min(0.35, state.vy * 0.032));
      ctx.rotate(tilt);

      ctx.shadowColor = "#5eead4";
      ctx.shadowBlur = 16;
      ctx.fillStyle = "#5eead4";
      ctx.beginPath();
      ctx.moveTo(-playerW / 2, playerH / 2 - 4);
      ctx.lineTo(playerW / 2, 0);
      ctx.lineTo(-playerW / 2, -playerH / 2 + 2);
      ctx.lineTo(-playerW / 2 + 6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.shadowBlur = 0;

      // Engine trail
      if (state.running) {
        ctx.fillStyle = "rgba(94, 234, 212, 0.35)";
        ctx.beginPath();
        ctx.moveTo(playerX, state.playerY + playerH / 2 - 4);
        ctx.lineTo(playerX - 18 - Math.random() * 14, state.playerY + playerH / 2);
        ctx.lineTo(playerX, state.playerY + playerH / 2 + 4);
        ctx.closePath();
        ctx.fill();
      }
    };

    loop();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#050914] p-4 sm:p-5">
      {/* HUD */}
      <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
        <span className="inline-flex items-center gap-2 text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
          LIVE 60 FPS CANVAS
        </span>
        <div className="flex items-center gap-4 tabular-nums">
          <span className="text-slate-400">
            HI <span className="text-slate-200">{String(highScore).padStart(4, "0")}</span>
          </span>
          <span className="text-teal-300 font-semibold">
            {String(score).padStart(4, "0")}
          </span>
        </div>
      </div>

      {/* Playable canvas container */}
      <div
        className="relative overflow-hidden rounded-xl border border-white/10 cursor-pointer select-none"
        onClick={jump}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.code === "Space" || e.code === "ArrowUp") {
            e.preventDefault();
            jump();
          }
        }}
        aria-label="Play Solar Skimmer mini game"
      >
        <canvas ref={canvasRef} className="block h-[230px] sm:h-[250px] w-full object-cover" />

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#050914]/65 backdrop-blur-[2px]">
            <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-50">
              {status === "gameover" ? `Crashed • Score ${score}` : "SOLAR SKIMMER"}
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-5 py-2 text-xs font-semibold text-[#07090e] transition-transform hover:scale-105"
            >
              {status === "gameover" ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Play Again
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Tap or Space to Launch
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <p className="mt-3 text-center font-mono text-[10px] tracking-[0.16em] uppercase text-slate-500">
        Click / Tap Canvas or Press Space to Jump • Saved via localStorage
      </p>
    </div>
  );
}
