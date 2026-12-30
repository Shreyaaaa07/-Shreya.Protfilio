import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "../data/profile";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const words = PROFILE.aboutEditorial.split(" ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wordEls = gsap.utils.toArray<HTMLElement>(".about-word");
      if (wordEls.length) {
        gsap.fromTo(
          wordEls,
          { opacity: 0.16, y: 8 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.05,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".about-statement",
              start: "top 82%",
              end: "bottom 50%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from(".about-metric", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-metrics-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Section Label */}
          <div className="lg:col-span-3">
            <div className="sticky top-28 space-y-4">
              <p className="text-sm text-slate-400">
                About
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium leading-snug text-slate-100">
                Engineering systems with precision &amp; craft
              </h2>
              <p className="text-sm leading-relaxed text-slate-400">
                {PROFILE.bioStatement}
              </p>
            </div>
          </div>

          {/* Right: Editorial scroll-scrubbed statement + metrics */}
          <div className="lg:col-span-9 space-y-16">
            <p className="about-statement font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-normal leading-[1.24] tracking-[-0.015em] text-slate-100">
              {words.map((word, idx) => (
                <span key={idx} className="about-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>

            {/* Metric Strip */}
            <div className="about-metrics-grid grid grid-cols-2 gap-4 md:grid-cols-4">
              {PROFILE.metrics.map((m) => (
                <div
                  key={m.label}
                  className="about-metric rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-200 hover:border-white/20"
                >
                  <p className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-50">
                    {m.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-200">{m.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
