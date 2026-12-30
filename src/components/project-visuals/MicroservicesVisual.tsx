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
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span>Cluster: healthy</span>
        </div>
        <div className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300 tabular-nums">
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
            sub="Socket.IO client"
            active={tick === 0}
          />
          <NodeCard
            icon={<UploadCloud className="h-4 w-4" />}
            label="Cloudinary"
            sub="Media pipeline"
            active={false}
          />
        </div>

        {/* Column 2: Broker & Cache */}
        <div className="space-y-2.5">
          <div
            className={`relative rounded-xl border p-3 text-center transition-colors duration-300 ${
              tick === 2
                ? "border-white/35 bg-white/[0.07]"
                : "border-white/12 bg-white/[0.025]"
            }`}
          >
            <p className="text-[11px] text-slate-400">
              Broker
            </p>
            <p className="mt-0.5 font-display text-sm font-medium text-slate-100">RabbitMQ</p>
            <p className="text-[10px] text-slate-500">Async events</p>
          </div>
          <div
            className={`relative rounded-xl border p-3 text-center transition-colors duration-300 ${
              tick === 3
                ? "border-white/35 bg-white/[0.07]"
                : "border-white/12 bg-white/[0.025]"
            }`}
          >
            <p className="text-[11px] text-slate-400">
              Cache / auth
            </p>
            <p className="mt-0.5 font-display text-sm font-medium text-slate-100">Redis + JWT</p>
            <p className="text-[10px] text-slate-500">Stateless</p>
          </div>
        </div>

        {/* Column 3: Microservices */}
        <div className="space-y-2">
          <NodeCard
            icon={<Users className="h-3.5 w-3.5" />}
            label="User Svc"
            sub="Auth & profiles"
            active={tick === 3}
            compact
          />
          <NodeCard
            icon={<Database className="h-3.5 w-3.5" />}
            label="Chat Svc"
            sub="MongoDB store"
            active={tick === 1}
            compact
          />
          <NodeCard
            icon={<Mail className="h-3.5 w-3.5" />}
            label="Mail Svc"
            sub="Async alerts"
            active={tick === 2}
            compact
          />
        </div>
      </div>

      {/* Live Event Terminal (code output -> IBM Plex Mono) */}
      <div className="relative z-10 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 font-mono text-[11px]">
        <div className="flex items-center gap-2 truncate">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="text-slate-500 shrink-0">
            {active.from} → {active.to}:
          </span>
          <span className="truncate text-slate-200">{active.msg}</span>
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
  compact,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  active: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border transition-colors duration-300 ${compact ? "p-2.5" : "p-3"} ${
        active
          ? "border-white/35 bg-white/[0.07]"
          : "border-white/10 bg-white/[0.025]"
      }`}
    >
      <div className="flex items-center gap-2 text-slate-100">
        <span className={active ? "text-slate-100" : "text-slate-400"}>{icon}</span>
        <span className="font-display text-xs font-medium truncate">{label}</span>
      </div>
      <p className="mt-0.5 pl-5 text-[10px] text-slate-400 truncate">{sub}</p>
    </div>
  );
}
