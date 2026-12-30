import { useEffect, useState } from "react";
import { Database, Mail, MessageSquare, ShieldCheck, UploadCloud, Users } from "lucide-react";

const EVENTS = [
  { from: "Client", to: "Socket.IO", msg: "msg.send { room: 'dev-core' }", ms: 28 },
  { from: "Socket.IO", to: "Chat Svc", msg: "chat.persist -> MongoDB", ms: 41 },
  { from: "RabbitMQ", to: "Mail Svc", msg: "event.notify.offlineUser", ms: 63 },
  { from: "Redis", to: "User Svc", msg: "jwt.session.verify HIT", ms: 12 },
];

export function MicroservicesVisual() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((prev) => (prev + 1) % EVENTS.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const active = EVENTS[tick];

  return (
    <div className="relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#080d16] p-5 sm:p-6">
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(94,234,212,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.12) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-[11px] text-teal-300">
          <span className="h-2 w-2 rounded-full bg-teal-300 animate-pulse" />
          <span>CLUSTER: HEALTHY</span>
        </div>
        <div className="rounded-full border border-teal-300/30 bg-teal-300/10 px-3 py-1 font-mono text-[11px] text-teal-200 tabular-nums">
          Latency: {active.ms}ms
        </div>
      </div>

      {/* Live topology nodes */}
      <div className="relative z-10 my-5 grid grid-cols-3 gap-3 items-center">
        {/* Column 1: Frontend */}
        <div className="space-y-2.5">
          <NodeCard
            icon={<MessageSquare className="h-4 w-4" />}
            label="Next.js 16"
            sub="Socket.IO Client"
            active={tick === 0}
            color="teal"
          />
          <NodeCard
            icon={<UploadCloud className="h-4 w-4" />}
            label="Cloudinary"
            sub="Media Pipeline"
            active={false}
            color="cyan"
          />
        </div>

        {/* Column 2: Broker & Cache */}
        <div className="space-y-2.5">
          <div
            className={`relative rounded-xl border p-3 text-center transition-all duration-300 ${
              tick === 2
                ? "border-orange-400/70 bg-orange-400/10 shadow-[0_0_24px_rgba(251,146,60,0.2)]"
                : "border-white/15 bg-white/[0.04]"
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-orange-300">
              Broker
            </p>
            <p className="mt-0.5 font-display text-sm font-semibold text-slate-100">RabbitMQ</p>
            <p className="font-mono text-[10px] text-slate-400">Async Events</p>
          </div>
          <div
            className={`relative rounded-xl border p-3 text-center transition-all duration-300 ${
              tick === 3
                ? "border-rose-400/70 bg-rose-400/10 shadow-[0_0_24px_rgba(248,113,113,0.2)]"
                : "border-white/15 bg-white/[0.04]"
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-rose-300">
              Cache / Auth
            </p>
            <p className="mt-0.5 font-display text-sm font-semibold text-slate-100">Redis + JWT</p>
            <p className="font-mono text-[10px] text-slate-400">Stateless</p>
          </div>
        </div>

        {/* Column 3: Microservices */}
        <div className="space-y-2">
          <NodeCard
            icon={<Users className="h-3.5 w-3.5" />}
            label="User Svc"
            sub="Auth & Profiles"
            active={tick === 3}
            color="teal"
            compact
          />
          <NodeCard
            icon={<Database className="h-3.5 w-3.5" />}
            label="Chat Svc"
            sub="MongoDB Store"
            active={tick === 1}
            color="indigo"
            compact
          />
          <NodeCard
            icon={<Mail className="h-3.5 w-3.5" />}
            label="Mail Svc"
            sub="Async Alerts"
            active={tick === 2}
            color="cyan"
            compact
          />
        </div>
      </div>

      {/* Live Event Terminal */}
      <div className="relative z-10 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 font-mono text-[11px]">
        <div className="flex items-center gap-2 truncate">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-300" />
          <span className="text-slate-400 shrink-0">
            {active.from} → {active.to}:
          </span>
          <span className="truncate text-teal-200">{active.msg}</span>
        </div>
        <span className="shrink-0 text-slate-500">200 OK</span>
      </div>
    </div>
  );
}

function NodeCard({
  icon,
  label,
  sub,
  active,
  color,
  compact,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  active: boolean;
  color: "teal" | "indigo" | "cyan";
  compact?: boolean;
}) {
  const activeStyle =
    color === "indigo"
      ? "border-indigo-400/70 bg-indigo-400/12 shadow-[0_0_20px_rgba(129,140,248,0.2)]"
      : color === "cyan"
      ? "border-cyan-400/70 bg-cyan-400/12 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
      : "border-teal-300/70 bg-teal-300/12 shadow-[0_0_20px_rgba(94,234,212,0.2)]";

  return (
    <div
      className={`rounded-xl border transition-all duration-300 ${compact ? "p-2.5" : "p-3"} ${
        active ? activeStyle : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <div className="flex items-center gap-2 text-slate-100">
        <span className={active ? "text-teal-300" : "text-slate-400"}>{icon}</span>
        <span className="font-display text-xs font-semibold truncate">{label}</span>
      </div>
      <p className="mt-0.5 pl-5 font-mono text-[9px] text-slate-400 truncate">{sub}</p>
    </div>
  );
}
