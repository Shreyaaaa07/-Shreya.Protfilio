import { type FormEvent, useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Music,
  Phone,
  Send,
  WifiOff,
} from "lucide-react";
import { PROFILE } from "../data/profile";

const INQUIRY_TYPES = [
  "Internship / Role",
  "Project Collaboration",
  "Freelance / Build",
  "General Inquiry",
];

export function ContactSection() {
  const accessKey = PROFILE.web3formsAccessKey.trim();
  const isConfigured = Boolean(accessKey);

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isConfigured) {
      setFormStatus("error");
      setFeedback("Contact form is offline because no Web3Forms access key is configured.");
      return;
    }

    if (botcheck) return;

    setFormStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: name.trim(),
          email: email.trim(),
          inquiry_type: inquiryType,
          subject: `[Portfolio · ${inquiryType}] from ${name.trim()}`,
          message: message.trim(),
          botcheck: false,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      setFormStatus("success");
      setFeedback("Message sent! Thanks for reaching out — I'll get back to you soon.");
      setName("");
      setEmail("");
      setInquiryType(INQUIRY_TYPES[0]);
      setMessage("");
    } catch (err) {
      setFormStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Could not send message right now. Please try emailing directly."
      );
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 px-5 pt-24 pb-10 sm:px-8 lg:px-14 lg:pt-32"
    >
      {/* Ambient backdrop glow */}
      <div
        className="ambient-orb -bottom-36 left-1/2 h-[440px] w-[780px] -translate-x-1/2 bg-teal-400/16"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Contact Header + Form Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Info & Direct Links */}
          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-teal-300">
              08 / Contact
            </p>
            <h2 className="font-display text-[clamp(2.6rem,5.8vw,4.5rem)] font-bold leading-[0.96] tracking-[-0.03em] text-slate-50">
              Get in <span className="text-gradient-accent">touch.</span>
            </h2>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-slate-400">
              Always excited to connect on internships, scalable backend systems, applied AI / RAG
              projects, or creative frontend collaborations.
            </p>

            {/* Primary email actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={copyEmail}
                data-cursor="COPY"
                className="group inline-flex items-center gap-2.5 rounded-full bg-teal-300 px-5 py-3 text-sm font-semibold text-[#07090e] transition-all hover:bg-white hover:shadow-[0_0_26px_rgba(94,234,212,0.45)]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? "Copied Email!" : PROFILE.email}</span>
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-teal-300/50 hover:text-teal-200"
              >
                <Mail className="h-4 w-4" />
                <span>Open Mail</span>
              </a>
            </div>

            {/* Compact Info Stack */}
            <div className="grid gap-3 pt-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PROFILE.phoneHref}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3.5 transition-all hover:border-teal-300/40 hover:bg-white/[0.05]"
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

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3.5">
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

          {/* Right: Web3Forms Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] border border-white/10 bg-white/[0.025] p-6 sm:p-8 backdrop-blur-xl space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-300">
                  Send a Message
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    isConfigured
                      ? "border-teal-300/35 bg-teal-300/10 text-teal-200"
                      : "border-white/10 bg-white/[0.04] text-slate-400"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isConfigured ? "bg-teal-300 animate-pulse" : "bg-slate-500"
                    }`}
                  />
                  {isConfigured ? "Web3Forms Active" : "Offline"}
                </span>
              </div>

              {!isConfigured && (
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 text-xs text-slate-300">
                  <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <p className="leading-relaxed">
                    This form is currently offline because no Web3Forms access key is configured.
                    You can reach me directly at{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-teal-300 underline underline-offset-2 hover:text-teal-200"
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>
                </div>
              )}

              {/* Honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-300/60 focus:outline-none focus:ring-1 focus:ring-teal-300/40 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-300/60 focus:outline-none focus:ring-1 focus:ring-teal-300/40 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-inquiry"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400"
                >
                  Inquiry Type
                </label>
                <select
                  id="contact-inquiry"
                  name="inquiryType"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#070a12] px-4 py-3 text-sm text-slate-100 focus:border-teal-300/60 focus:outline-none focus:ring-1 focus:ring-teal-300/40 transition-colors"
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#0b1019] text-slate-100">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or idea…"
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-300/60 focus:outline-none focus:ring-1 focus:ring-teal-300/40 transition-colors"
                />
              </div>

              {formStatus === "success" && (
                <div className="flex items-center gap-2.5 rounded-xl border border-teal-300/35 bg-teal-300/10 px-4 py-3 text-xs sm:text-sm text-teal-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {formStatus === "error" && feedback && (
                <div className="flex items-center gap-2.5 rounded-xl border border-rose-400/35 bg-rose-400/10 px-4 py-3 text-xs sm:text-sm text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={!isConfigured || formStatus === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-300 px-6 py-3.5 text-sm font-semibold text-[#07090e] transition-all hover:bg-white hover:shadow-[0_0_26px_rgba(94,234,212,0.45)] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-teal-300 disabled:hover:shadow-none sm:w-auto"
              >
                {formStatus === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{isConfigured ? "Send Message" : "Form Offline"}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Large Name Footer */}
        <div className="mt-24 border-t border-white/10 pt-14">
          <p className="select-none font-display text-[clamp(2.6rem,11.2vw,10rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-slate-100/95">
            {PROFILE.firstName}{" "}
            <span className="text-gradient-accent">{PROFILE.lastName}</span>
          </p>

          <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
            {/* Email + Social Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-teal-300 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-teal-300"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-teal-300"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-teal-300"
              >
                <Music className="h-4 w-4" />
                <span>Spotify</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-teal-300"
              >
                <Phone className="h-4 w-4" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex items-center justify-between gap-5 md:justify-end">
              <p className="font-mono text-[11px] text-slate-500">
                © {new Date().getFullYear()} {PROFILE.fullName}
              </p>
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
        </div>
      </div>
    </footer>
  );
}
