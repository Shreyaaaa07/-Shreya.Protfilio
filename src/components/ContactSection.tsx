import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PROFILE } from "../data/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 px-5 pt-24 pb-10 sm:px-8 lg:px-14 lg:pt-32"
    >
      {/* Ambient backdrop glow */}
      <div
        className="ambient-orb -bottom-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 bg-teal-400/18"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          {/* Left big CTA */}
          <div className="lg:col-span-8 space-y-6">
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-teal-300">
              06 / Contact
            </p>
            <h2 className="font-display text-[clamp(2.8rem,7vw,5.8rem)] font-bold leading-[0.94] tracking-[-0.03em] text-slate-50">
              Let&apos;s build something
              <br />
              <span className="text-gradient-accent">extraordinary.</span>
            </h2>
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-400">
              Always excited to connect on internships, scalable backend systems, applied AI / RAG
              projects, or creative frontend collaborations.
            </p>

            {/* Primary email actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={copyEmail}
                data-cursor="COPY"
                className="group inline-flex items-center gap-2.5 rounded-full bg-teal-300 px-6 py-3.5 text-sm font-semibold text-[#07090e] transition-all hover:bg-white hover:shadow-[0_0_28px_rgba(94,234,212,0.5)]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? "Copied Email!" : PROFILE.email}</span>
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-teal-300/50 hover:text-teal-200"
              >
                <Mail className="h-4 w-4" />
                <span>Send Message</span>
              </a>
            </div>
          </div>

          {/* Right direct info cards */}
          <div className="lg:col-span-4 space-y-3">
            <a
              href={PROFILE.phoneHref}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 transition-all hover:border-teal-300/40 hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-teal-300" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-slate-100">{PROFILE.phone}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 transition-all hover:border-teal-300/40 hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-3">
                <Github className="h-4 w-4 text-teal-300" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-slate-100">{PROFILE.githubHandle}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 transition-all hover:border-teal-300/40 hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-teal-300" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-slate-100">{PROFILE.fullName}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500" />
            </a>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4">
              <MapPin className="h-4 w-4 text-teal-300" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                  Location
                </p>
                <p className="text-sm font-medium text-slate-100">{PROFILE.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-display text-sm font-medium text-slate-200">
              Designed &amp; Engineered for {PROFILE.fullName}
            </p>
            <p className="font-mono text-[11px] text-slate-500">
              © {new Date().getFullYear()} • React, TypeScript, Three.js, GSAP &amp; Matter.js
            </p>
          </div>

          <a
            href="#home"
            data-cursor="TOP"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-slate-300 transition-all hover:border-teal-300/50 hover:text-teal-200"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
