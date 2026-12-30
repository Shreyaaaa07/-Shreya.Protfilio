import { useEffect, useState } from "react";
import { Check, Copy, Menu, X } from "lucide-react";
import { PROFILE } from "../data/profile";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#07090e]/82 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
            : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-slate-100"
            data-cursor="TOP"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-xs font-mono text-teal-300 transition-colors group-hover:border-teal-300/50 group-hover:bg-teal-300/10">
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline">
              {PROFILE.firstName}
              <span className="text-teal-300">.</span>
            </span>
          </a>

          {/* Center email pill (desktop) */}
          <button
            onClick={copyEmail}
            data-cursor="COPY"
            className={`hidden md:flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-300 ${
              scrolled
                ? "border-white/10 bg-[#0b0f18]/80 backdrop-blur-xl text-slate-300 hover:border-teal-300/40 hover:text-teal-200"
                : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-teal-300/40 hover:text-teal-200"
            }`}
            title="Click to copy email"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300 animate-pulse" />
            <span>{copied ? "Copied to clipboard!" : PROFILE.email}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-teal-300" />
            ) : (
              <Copy className="h-3 w-3 opacity-60" />
            )}
          </button>

          {/* Desktop nav links */}
          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full border px-2 py-1 transition-all duration-300 ${
              scrolled
                ? "border-white/10 bg-[#0b0f18]/80 backdrop-blur-xl"
                : "border-white/10 bg-white/[0.02] backdrop-blur-md"
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-slate-300 transition-colors hover:bg-white/[0.07] hover:text-teal-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0b0f18]/80 text-slate-200 backdrop-blur-xl lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#07090e]/95 px-8 py-24 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-5">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline gap-4 font-display text-4xl font-semibold text-slate-100 transition-colors hover:text-teal-300"
            >
              <span className="font-mono text-xs text-teal-300/70">0{idx + 1}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </div>

        <div className="space-y-3 border-t border-white/10 pt-6">
          <button
            onClick={copyEmail}
            className="flex items-center gap-2 font-mono text-sm text-teal-300"
          >
            <span>{copied ? "Email copied!" : PROFILE.email}</span>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </button>
          <p className="font-mono text-xs text-slate-400">{PROFILE.phone} • {PROFILE.location}</p>
        </div>
      </div>
    </>
  );
}
