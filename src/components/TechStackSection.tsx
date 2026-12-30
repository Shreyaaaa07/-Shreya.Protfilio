import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { RotateCcw, Sparkles } from "lucide-react";
import { PHYSICS_SKILLS, SKILL_GROUPS } from "../data/profile";

export function TechStackSection() {
  const arenaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const [zeroG, setZeroG] = useState(false);

  const pulseBodies = () => {
    bodiesRef.current.forEach((b) => {
      Matter.Body.applyForce(b, b.position, {
        x: (Math.random() - 0.5) * 0.24,
        y: -0.22 - Math.random() * 0.16,
      });
    });
  };

  const toggleGravity = () => {
    const engine = engineRef.current;
    if (!engine) return;
    setZeroG((prev) => {
      const next = !prev;
      engine.gravity.y = next ? 0.08 : 0.95;
      if (next) pulseBodies();
      return next;
    });
  };

  const respawn = () => {
    const container = arenaRef.current;
    if (!container) return;
    const width = container.clientWidth;
    bodiesRef.current.forEach((b, i) => {
      const x = 70 + ((i * 97) % Math.max(180, width - 140));
      const y = -30 - (i % 5) * 58;
      Matter.Body.setPosition(b, { x, y });
      Matter.Body.setVelocity(b, { x: (Math.random() - 0.5) * 3, y: 1 });
      Matter.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.06);
    });
  };

  useEffect(() => {
    const container = arenaRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const getSize = () => ({
      width: container.clientWidth || 960,
      height: container.clientHeight || 440,
    });

    let { width, height } = getSize();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.95 },
    });
    engineRef.current = engine;

    const wallThick = 80;
    const makeWalls = (w: number, h: number) => [
      // floor
      Matter.Bodies.rectangle(w / 2, h + wallThick / 2 - 2, w + wallThick * 2, wallThick, {
        isStatic: true,
        restitution: 0.65,
      }),
      // ceiling
      Matter.Bodies.rectangle(w / 2, -260, w + wallThick * 2, wallThick, {
        isStatic: true,
      }),
      // left
      Matter.Bodies.rectangle(-wallThick / 2 + 2, h / 2 - 60, wallThick, h + 520, {
        isStatic: true,
      }),
      // right
      Matter.Bodies.rectangle(w + wallThick / 2 - 2, h / 2 - 60, wallThick, h + 520, {
        isStatic: true,
      }),
    ];

    let walls = makeWalls(width, height);
    Matter.Composite.add(engine.world, walls);

    // Scale sphere radius slightly on compact screens
    const scaleFactor = width < 640 ? 0.72 : width < 960 ? 0.88 : 1;

    const bodies = PHYSICS_SKILLS.map((skill, idx) => {
      const r = Math.round(skill.radius * scaleFactor);
      const x = r + 18 + ((idx * 103) % Math.max(120, width - r * 2 - 36));
      const y = 30 + Math.floor(idx / 5) * 78;
      const body = Matter.Bodies.circle(x, y, r, {
        restitution: 0.72,
        friction: 0.08,
        frictionAir: 0.008,
        density: 0.0022,
        label: skill.name,
      });
      (body as Matter.Body & { meta?: { color: string; r: number; name: string } }).meta = {
        color: skill.color,
        r,
        name: skill.name,
      };
      return body;
    });

    bodiesRef.current = bodies;
    Matter.Composite.add(engine.world, bodies);

    // Mouse / Touch drag control
    const mouse = Matter.Mouse.create(canvas);
    // Allow page scrolling when wheeling over canvas
    const mouseWithWheel = mouse as Matter.Mouse & {
      mousewheel: (e: Event) => void;
    };
    mouse.element.removeEventListener("mousewheel", mouseWithWheel.mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", mouseWithWheel.mousewheel);
    mouse.pixelRatio = dpr;

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.18,
        render: { visible: false },
      },
    });
    Matter.Composite.add(engine.world, mouseConstraint);

    let rafId = 0;
    let lastTime = performance.now();

    const renderLoop = (now: number) => {
      rafId = requestAnimationFrame(renderLoop);
      const delta = Math.min(32, now - lastTime);
      lastTime = now;

      Matter.Engine.update(engine, delta);

      ctx.clearRect(0, 0, width, height);

      // Subtle background radial lighting
      const glow = ctx.createRadialGradient(width * 0.5, height * 0.35, 20, width * 0.5, height * 0.45, width * 0.55);
      glow.addColorStop(0, "rgba(94, 234, 212, 0.07)");
      glow.addColorStop(0.55, "rgba(129, 140, 248, 0.04)");
      glow.addColorStop(1, "rgba(7, 9, 14, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Draw each 3D-shaded physics orb
      bodies.forEach((b) => {
        const meta = (b as Matter.Body & { meta?: { color: string; r: number; name: string } }).meta;
        if (!meta) return;
        const { color, r, name } = meta;

        ctx.save();
        ctx.translate(b.position.x, b.position.y);
        ctx.rotate(b.angle);

        // Outer subtle shadow
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;

        // 3D sphere shading
        const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.34, r * 0.12, 0, 0, r);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.24)");
        grad.addColorStop(0.32, "rgba(15, 23, 42, 0.92)");
        grad.addColorStop(1, "rgba(7, 9, 14, 0.98)");

        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.shadowBlur = 0;

        // Crisp colored rim border
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = color + "aa";
        ctx.stroke();

        // Top specular crescent
        ctx.beginPath();
        ctx.arc(-r * 0.24, -r * 0.28, r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
        ctx.fill();

        // Label
        ctx.fillStyle = "#f1f5f9";
        ctx.font = `600 ${Math.max(10, Math.round(r * 0.27))}px "Space Grotesk", system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(name, 0, 1);

        ctx.restore();
      });
    };

    rafId = requestAnimationFrame(renderLoop);

    const onResize = () => {
      const next = getSize();
      width = next.width;
      height = next.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      Matter.Composite.remove(engine.world, walls);
      walls = makeWalls(width, height);
      Matter.Composite.add(engine.world, walls);
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      engineRef.current = null;
    };
  }, []);

  return (
    <section
      id="stack"
      className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-teal-300 mb-3">
              05 / Interactive Tech Stack
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50">
              My <span className="text-gradient-accent">Playground</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-400">
              Grab, drag, and toss the skill spheres around — or switch into Zero-G mode to watch
              the entire stack float.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={toggleGravity}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-all ${
                zeroG
                  ? "border-indigo-400/60 bg-indigo-400/15 text-indigo-200"
                  : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-teal-300/40 hover:text-teal-200"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{zeroG ? "Zero-G: ON" : "Zero-G Mode"}</span>
            </button>
            <button
              onClick={pulseBodies}
              className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-teal-300/40 hover:text-teal-200"
            >
              Pulse
            </button>
            <button
              onClick={respawn}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-teal-300/40 hover:text-teal-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Drop</span>
            </button>
          </div>
        </div>

        {/* Matter.js Interactive Physics Pit */}
        <div
          ref={arenaRef}
          data-cursor="DRAG"
          className="relative h-[380px] sm:h-[440px] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#080c14]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(rgba(148,163,184,0.45) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          <canvas
            ref={canvasRef}
            className="relative z-10 block h-full w-full touch-none cursor-grab active:cursor-grabbing"
          />
        </div>
        <p className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
          <span>Physics Engine: Matter.js</span>
          <span>Drag &amp; toss any sphere • 20 Skills</span>
        </p>

        {/* Clean Categorized Skills Matrix (for recruiters / scannability) */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-teal-300/30"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300 mb-3">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
