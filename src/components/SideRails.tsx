import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/profile";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export function SideRails() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 120) {
        setActive("contact");
        return;
      }

      const probeY = window.innerHeight * 0.42;
      let currentId = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentId = id;
        }
      }
      setActive(currentId);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <>
      {/* Left Social Rail */}
      <aside className="fixed bottom-8 left-5 z-30 hidden 2xl:flex flex-col items-center gap-4">
        <div className="flex flex-col gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-teal-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-teal-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-teal-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.phoneHref}
            aria-label="Phone"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-teal-300"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
        <div className="h-14 w-[1px] bg-gradient-to-b from-teal-300/50 to-transparent" />
      </aside>

      {/* Right Section Dots */}
      <aside className="fixed right-5 top-1/2 z-30 hidden 2xl:flex -translate-y-1/2 flex-col items-end gap-3.5">
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group flex items-center gap-2.5"
              aria-label={`Jump to ${s.label}`}
            >
              <span
                className={`font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
                  isActive
                    ? "opacity-100 text-teal-300 translate-x-0"
                    : "opacity-0 text-slate-500 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {s.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-2.5 w-2.5 bg-teal-300 shadow-[0_0_12px_rgba(94,234,212,0.9)]"
                    : "h-1.5 w-1.5 bg-white/25 group-hover:bg-teal-300/70"
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
