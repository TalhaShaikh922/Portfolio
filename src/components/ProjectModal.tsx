import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ExternalLink, Github, CheckCircle2 } from "lucide-react";

export interface ShowcaseProject {
  id: number;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  approachAndSolution: string;
  keyFeatures: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageSrc?: string;
  isIllustrative?: boolean;
  previewLabel: string;
}

interface ProjectModalProps {
  project: ShowcaseProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ProjectModal = ({ project, onClose, onPrev, onNext }: ProjectModalProps) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0B0B0D]/95 shadow-2xl"
        style={{ boxShadow: "0 32px 96px rgba(0,0,0,0.8)" }}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#0B0B0D]/90 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-cyan-300/80">{project.number}</span>
            <span className="text-xs uppercase tracking-widest text-white/50">{project.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onPrev}
              aria-label="Previous project"
              className="p-2 rounded-lg border border-white/10 text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={onNext}
              aria-label="Next project"
              className="p-2 rounded-lg border border-white/10 text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              ref={closeBtnRef}
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-lg border border-white/10 text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 space-y-7">
          {/* Preview Area */}
          <div className="relative h-56 md:h-72 rounded-xl overflow-hidden border border-white/10 bg-[#070709] flex items-center justify-center">
            {project.imageSrc && !imgError ? (
              <>
                <img
                  src={project.imageSrc}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
                {project.isIllustrative && (
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/75 border border-white/10 text-[10px] text-white/70">
                    Illustrative visual — not an actual application screenshot
                  </span>
                )}
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-white/[0.04] via-[#09090B] to-cyan-950/20">
                <p className="text-sm font-medium text-white/85 mb-1">{project.title}</p>
                <p className="text-xs text-white/45 mb-4">{project.previewLabel}</p>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass text-xs"
                    style={{ color: "rgba(103,232,249,0.95)", borderColor: "rgba(103,232,249,0.25)" }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Visit Live Website
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Title & Overview */}
          <div>
            <h3 id="project-modal-title" className="text-2xl md:text-3xl font-bold text-white mb-3">
              {project.title}
            </h3>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-cyan-300/80 mb-1.5">
              Project Overview
            </h4>
            <p className="text-sm md:text-base leading-relaxed text-[#BDBDBD]">
              {project.overview}
            </p>
          </div>

          {/* Two-column Problem & Approach */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl border border-white/[0.07] bg-white/[0.02]">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2">
                Problem Statement
              </h4>
              <p className="text-sm leading-relaxed text-[#BDBDBD]">
                {project.problemStatement}
              </p>
            </div>

            <div className="p-5 rounded-xl border border-white/[0.07] bg-white/[0.02]">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2">
                My Approach &amp; Solution
              </h4>
              <p className="text-sm leading-relaxed text-[#BDBDBD]">
                {project.approachAndSolution}
              </p>
            </div>
          </div>

          {/* Key Features & Tech Stack */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl border border-white/[0.07] bg-white/[0.02]">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                {project.keyFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#BDBDBD]">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-cyan-300/70" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-xl border border-white/[0.07] bg-white/[0.02] flex flex-col justify-between gap-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-medium text-white/75 border border-white/10 bg-white/[0.04]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-3 pt-4 border-t border-white/[0.08]">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass text-xs"
                    >
                      <Github className="w-4 h-4" />
                      GitHub Repository
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass text-xs"
                      style={{ color: "rgba(103,232,249,0.95)", borderColor: "rgba(103,232,249,0.25)" }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
