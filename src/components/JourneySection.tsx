import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Code2, GraduationCap } from "lucide-react";
import { JOURNEY } from "../data/profile";

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".journey-progress-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".journey-list",
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".journey-card").forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={ref}
      className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-16 text-center space-y-3">
          <p className="font-mono text-xs tracking-[0.26em] uppercase text-teal-300">
            03 / Education &amp; Milestones
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50">
            My <span className="text-gradient-accent">Journey</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-slate-400">
            Academic foundations in computer science paired with continuous hands-on shipping and
            certified data science training.
          </p>
        </div>

        <div className="journey-list relative">
          {/* Base line */}
          <div className="absolute left-5 top-0 bottom-0 w-[1px] bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          {/* Glowing scroll-drawn beam */}
          <div className="journey-progress-line absolute left-5 top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-teal-300 via-cyan-300 to-indigo-400 shadow-[0_0_16px_rgba(94,234,212,0.7)] md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-14">
            {JOURNEY.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const Icon =
                item.type === "EDUCATION"
                  ? GraduationCap
                  : item.type === "CERTIFICATION"
                  ? Award
                  : Code2;

              return (
                <div
                  key={`${item.title}-${idx}`}
                  className={`journey-card relative grid items-start gap-6 pl-14 md:grid-cols-2 md:pl-0`}
                >
                  {/* Node dot */}
                  <div className="absolute left-5 top-6 -translate-x-1/2 flex h-4 w-4 items-center justify-center rounded-full border border-teal-300 bg-[#07090e] shadow-[0_0_14px_rgba(94,234,212,0.7)] md:left-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                  </div>

                  {/* Card */}
                  <div
                    className={`rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-7 backdrop-blur-md transition-all duration-300 hover:border-teal-300/35 hover:bg-white/[0.04] ${
                      isLeft ? "md:col-start-1 md:mr-10 md:text-right" : "md:col-start-2 md:ml-10"
                    }`}
                  >
                    <div
                      className={`mb-3 flex items-center gap-2.5 ${
                        isLeft ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/25 bg-teal-300/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase text-teal-200">
                        <Icon className="h-3 w-3" />
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{item.year}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-teal-200/90">{item.org}</p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                      {item.meta}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                      {item.description}
                    </p>

                    <div
                      className={`mt-4 flex flex-wrap gap-1.5 ${
                        isLeft ? "md:justify-end" : ""
                      }`}
                    >
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
