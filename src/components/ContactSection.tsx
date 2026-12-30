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
      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Contact Header + Form Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Info & Direct Links */}
          <div className="space-y-6 lg:col-span-5">
            <p className="text-sm text-slate-400">
              Contact
            </p>
            <h2 className="font-display text-[clamp(2.6rem,5.4vw,4.35rem)] font-medium leading-[1] tracking-[-0.02em] text-slate-50">
              Get in <span className="italic text-slate-300">touch.</span>
            </h2>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-slate-400">
              Always excited to connect on internships, scalable backend systems, applied AI / RAG
              projects, or creative frontend collaborations.
            </p>

            {/* Primary email actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={copyEmail}
                data-cursor="Copy"
                className="group inline-flex items-center gap-2.5 rounded-full bg-teal-400 px-5 py-3 text-sm font-medium text-[#07090e] transition-colors hover:bg-teal-300"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? "Copied email!" : PROFILE.email}</span>
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-teal-300/40 px-5 py-3 text-sm font-medium text-teal-300 transition-colors hover:border-teal-300/70 hover:text-teal-200"
              >
                <Mail className="h-4 w-4" />
                <span>Open mail</span>
              </a>
            </div>

            {/* Compact Info Stack */}
            <div className="grid gap-3 pt-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PROFILE.phoneHref}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-teal-300/40"
              >
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-teal-300" />
                  <div>
                    <p className="text-xs text-slate-500">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-teal-300">{PROFILE.phone}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-teal-300/70" />
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3.5">
                <MapPin className="h-4 w-4 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">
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
              className="rounded-[28px] border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-slate-200">
                  Send a message
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-slate-300">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isConfigured ? "bg-slate-200" : "bg-slate-500"
                    }`}
                  />
                  {isConfigured ? "Form active" : "Offline"}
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
                    className="block text-xs text-slate-400"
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
                    className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-white/35 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs text-slate-400"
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
                    className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-white/35 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-inquiry"
                  className="block text-xs text-slate-400"
                >
                  Inquiry type
                </label>
                <select
                  id="contact-inquiry"
                  name="inquiryType"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#070a12] px-4 py-3 text-sm text-slate-100 focus:border-white/35 focus:outline-none transition-colors"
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
                  className="block text-xs text-slate-400"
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
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-white/35 focus:outline-none transition-colors"
                />
              </div>

              {formStatus === "success" && (
                <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.05] px-4 py-3 text-xs sm:text-sm text-slate-100">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-slate-300" />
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-400 px-6 py-3.5 text-sm font-medium text-[#07090e] transition-colors hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-teal-400 sm:w-auto"
              >
                {formStatus === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{isConfigured ? "Send message" : "Form offline"}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Large Name Footer */}
        <div className="mt-24 border-t border-white/10 pt-14">
          <p className="select-none font-display text-[clamp(2.6rem,10.5vw,9rem)] font-medium leading-[0.94] tracking-[-0.025em] text-slate-100">
            {PROFILE.firstName}{" "}
            <span className="italic text-slate-300">{PROFILE.lastName}</span>
          </p>

          <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
            {/* Email + Social Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm text-teal-300 transition-colors hover:text-teal-200"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-teal-300 transition-colors hover:text-teal-200"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-teal-300 transition-colors hover:text-teal-200"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-teal-300 transition-colors hover:text-teal-200"
              >
                <Music className="h-4 w-4" />
                <span>Spotify</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm text-teal-300 transition-colors hover:text-teal-200"
              >
                <Phone className="h-4 w-4" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex items-center justify-between gap-5 md:justify-end">
              <p className="text-xs text-slate-500">
                © {new Date().getFullYear()} {PROFILE.fullName}
              </p>
              <a
                href="#home"
                data-cursor="Top"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-teal-300/40 px-4 py-2 text-xs font-medium text-teal-300 transition-colors hover:border-teal-300/70 hover:text-teal-200"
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
