import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, Gamepad2, Github, Play, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "../data/profile";
import { MicroservicesVisual } from "./project-visuals/MicroservicesVisual";
import { RagVisual } from "./project-visuals/RagVisual";
import { SolarSkimmerGame } from "./project-visuals/SolarSkimmerGame";
import { ProjectVideoVisual } from "./project-visuals/ProjectVideoVisual";

export function ProjectsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);
  const [showGameVideo, setShowGameVideo] = useState(false);

  const project = PROJECTS[activeIdx];
  const hasLiveUrl = Boolean(project.liveUrl?.trim());
  const hasVideoUrl = Boolean(project.videoUrl?.trim());

  const handleSelectProject = (idx: number) => {
    setActiveIdx(idx);
    setShowGameVideo(false);
  };

  const renderVisual = (item: ProjectItem) => {
    const videoUrl = item.videoUrl?.trim();

    // Solar Skimmer: show playable game by default; toggle video when requested
    if (item.visualType === "game") {
      if (videoUrl && showGameVideo) {
        return (
          <ProjectVideoVisual
            title={item.title}
            videoUrl={videoUrl}
            onBackToGame={() => setShowGameVideo(false)}
          />
        );
      }
      return <SolarSkimmerGame />;
    }

    // Other projects: if videoUrl exists, show the video in the visual box
    if (videoUrl) {
      return <ProjectVideoVisual title={item.title} videoUrl={videoUrl} />;
    }

    if (item.visualType === "microservices") return <MicroservicesVisual />;
    return <RagVisual />;
  };

  return (
    <section
      id="work"
      className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-slate-400 mb-2">
              Selected work
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-slate-50">
              Featured <span className="italic text-slate-300">projects</span>
            </h2>
          </div>

          {/* Project switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => handleSelectProject(idx)}
                className={`rounded-full border px-4 py-2 text-xs sm:text-sm transition-colors duration-200 ${
                  idx === activeIdx
                    ? "border-teal-300/60 bg-teal-400/15 text-teal-200"
                    : "border-white/12 bg-white/[0.02] text-teal-300/80 hover:border-teal-300/40 hover:text-teal-200"
                }`}
              >
                {p.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Main Showcase Card */}
        <div
          key={project.id}
          className="grid gap-8 rounded-[28px] border border-white/10 bg-white/[0.02] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10 animate-role-in"
        >
          {/* Left: Details */}
          <div className="flex flex-col justify-between lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span>{project.category}</span>
                <span className="ml-auto text-slate-500">{project.date}</span>
              </div>

              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-slate-50">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                {project.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300/90">
                {project.summary}
              </p>

              {/* Key highlights */}
              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-black/30 p-3 text-center"
                  >
                    <p className="font-display text-sm sm:text-base font-medium text-slate-100">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {/* Stack */}
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => setDetailProject(project)}
                  data-cursor="Read"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#07090e] transition-colors hover:bg-teal-300"
                >
                  <span>Deep dive</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                {hasLiveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-teal-300/40 px-5 py-2.5 text-xs sm:text-sm font-medium text-teal-300 transition-colors hover:border-teal-300/70 hover:text-teal-200"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live demo</span>
                  </a>
                )}
                {project.visualType === "game" && hasVideoUrl && (
                  <button
                    type="button"
                    onClick={() => setShowGameVideo((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full border border-teal-300/40 px-5 py-2.5 text-xs sm:text-sm font-medium text-teal-300 transition-colors hover:border-teal-300/70 hover:text-teal-200"
                  >
                    {showGameVideo ? (
                      <>
                        <Gamepad2 className="h-4 w-4" />
                        <span>Play game</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        <span>Watch video</span>
                      </>
                    )}
                  </button>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-teal-300/40 px-5 py-2.5 text-xs sm:text-sm font-medium text-teal-300 transition-colors hover:border-teal-300/70 hover:text-teal-200"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Live Interactive Preview */}
          <div className="lg:col-span-7">{renderVisual(project)}</div>
        </div>
      </div>

      {/* Deep Dive Modal */}
      {detailProject && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setDetailProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b1019] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setDetailProject(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-teal-300 hover:border-teal-300/50 hover:text-teal-200"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs text-slate-400">
              {detailProject.category} · {detailProject.date}
            </p>
            <h3 id="project-modal-title" className="mt-2 font-display text-3xl font-medium text-slate-50">
              {detailProject.title}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{detailProject.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {detailProject.summary}
            </p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <p className="text-xs text-slate-400">
                Engineering highlights
              </p>
              {detailProject.highlights.map((h) => (
                <div key={h} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span className="leading-relaxed">{h}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-3 text-xs text-slate-400">
                Technologies used
              </p>
              <div className="flex flex-wrap gap-2">
                {detailProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {detailProject.liveUrl?.trim() && (
                <a
                  href={detailProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-5 py-2.5 text-sm font-medium text-[#07090e] hover:bg-teal-300 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live demo</span>
                </a>
              )}
              <a
                href={detailProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  detailProject.liveUrl?.trim()
                    ? "border border-teal-300/40 text-teal-300 hover:border-teal-300/70 hover:text-teal-200"
                    : "bg-teal-400 text-[#07090e] hover:bg-teal-300"
                }`}
              >
                <Github className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>
              <button
                onClick={() => setDetailProject(null)}
                className="rounded-full border border-teal-300/35 px-5 py-2.5 text-sm text-teal-300 hover:border-teal-300/60 hover:text-teal-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
