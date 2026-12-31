import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { ShowcaseProject } from "./ProjectModal";

interface ProjectCarousel3DProps {
  projects: ShowcaseProject[];
  onSelectProject: (project: ShowcaseProject, index: number) => void;
  isModalOpen: boolean;
}

export const ProjectCarousel3D = ({
  projects,
  onSelectProject,
  isModalOpen,
}: ProjectCarousel3DProps) => {
  const [phase, setPhase] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const total = projects.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Continuous smooth 3D movement using requestAnimationFrame
  useEffect(() => {
    if (isPaused || isModalOpen || prefersReducedMotion) {
      lastTimeRef.current = null;
      return;
    }

    let rafId: number;
    const speed = 0.26; // smooth continuous cards per second

    const tick = (now: number) => {
      if (lastTimeRef.current !== null && !document.hidden) {
        const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
        setPhase((prev) => (prev + dt * speed) % total);
      }
      lastTimeRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, isModalOpen, prefersReducedMotion, total]);

  const activeIndex = Math.round(phase) % total;

  const goPrev = useCallback(() => {
    setPhase((prev) => (Math.round(prev) - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setPhase((prev) => (Math.round(prev) + 1) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goPrev();
      else goNext();
    }
    dragStartX.current = null;
  };

  const getOffset = (index: number) => {
    let diff = index - phase;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      className="relative select-none outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      aria-label="Continuous 3D project showcase carousel"
    >
      {/* Desktop / Tablet Curved 3D Stage */}
      <div
        className="hidden md:flex relative h-[460px] items-center justify-center overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {projects.map((project, index) => {
            const offset = getOffset(index);
            const absOffset = Math.abs(offset);
            const isCenter = absOffset < 0.45;

            const translateX = offset * 285;
            const translateZ = -absOffset * 135;
            const rotateY = offset * -20;
            const scale = Math.max(0.7, 1 - absOffset * 0.14);
            const opacity = Math.max(0.35, 1 - absOffset * 0.28);
            const zIndex = Math.round(30 - absOffset * 10);

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (isCenter) {
                    onSelectProject(project, index);
                  } else {
                    setPhase(index);
                  }
                }}
                className="absolute w-[370px] rounded-2xl border bg-[#0E0E11]/85 backdrop-blur-md p-4 cursor-pointer"
                style={{
                  transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  willChange: "transform, opacity",
                  borderColor: isCenter ? "rgba(103,232,249,0.55)" : "rgba(255,255,255,0.18)",
                  boxShadow: isCenter
                    ? "0 24px 64px rgba(0,0,0,0.7), 0 0 28px rgba(103,232,249,0.16), 0 0 0 1px rgba(103,232,249,0.35)"
                    : "0 16px 40px rgba(0,0,0,0.45)",
                  WebkitBoxReflect:
                    "below 10px linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.18) 100%)",
                }}
              >
                {/* Visual Preview */}
                <div className="relative h-48 rounded-xl overflow-hidden border border-white/[0.08] bg-[#070709] mb-4 flex items-center justify-center">
                  {project.imageSrc ? (
                    <img
                      src={project.imageSrc}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-white/[0.04] via-[#09090B] to-cyan-950/20">
                      <span className="text-xs font-medium text-white/85 mb-1">
                        {project.title}
                      </span>
                      <span className="text-[11px] text-white/45">
                        {project.previewLabel}
                      </span>
                    </div>
                  )}
                </div>

                {/* Concise Card Info */}
                <div className="px-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-cyan-300/80">
                      {project.number}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-white/45">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white truncate">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#8E8E8E] line-clamp-2 leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="pt-1 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-cyan-300/85 inline-flex items-center gap-1">
                      View Project <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Simplified Card View */}
      <div className="md:hidden">
        <div
          className="rounded-2xl border bg-[#0E0E11]/90 backdrop-blur-md p-4"
          style={{
            borderColor: "rgba(103,232,249,0.45)",
            boxShadow: "0 16px 40px rgba(0,0,0,0.55), 0 0 20px rgba(103,232,249,0.12)",
          }}
        >
          {(() => {
            const project = projects[activeIndex];
            return (
              <div onClick={() => onSelectProject(project, activeIndex)} className="cursor-pointer space-y-3">
                <div className="relative h-44 rounded-xl overflow-hidden border border-white/[0.08] bg-[#070709] flex items-center justify-center">
                  {project.imageSrc ? (
                    <img
                      src={project.imageSrc}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <p className="text-xs font-medium text-white/85 mb-1">{project.title}</p>
                      <p className="text-[11px] text-white/45">{project.previewLabel}</p>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-cyan-300/80">{project.number}</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/45">{project.category}</span>
                </div>
                <h3 className="text-base font-semibold text-white">{project.title}</h3>
                <p className="text-xs text-[#8E8E8E] line-clamp-2 leading-relaxed">
                  {project.shortDescription}
                </p>
                <span className="text-[11px] font-medium text-cyan-300/85 inline-flex items-center gap-1">
                  View Project <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Controls & Indicators */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={goPrev}
          aria-label="Previous project"
          className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:text-white hover:border-white/25 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setPhase(idx)}
              aria-label={`Go to ${p.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex ? "w-6 bg-cyan-300/85" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          aria-label="Next project"
          className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:text-white hover:border-white/25 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
