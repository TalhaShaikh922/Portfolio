import { useState, useEffect, useRef, useCallback } from "react";
import { useInView } from "react-intersection-observer";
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
  const [isMobile, setIsMobile] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);
  const lastTimeRef = useRef<number | null>(null);
  const total = projects.length;

  const { ref: inViewRef, inView } = useInView({ threshold: 0.1 });

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mqMotion.matches);
    const onMotion = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mqMotion.addEventListener("change", onMotion);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });

    return () => {
      mqMotion.removeEventListener("change", onMotion);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Continuous smooth 3D movement using requestAnimationFrame; pauses when off-screen, hovered, modal open, or reduced motion
  useEffect(() => {
    if (isPaused || isModalOpen || prefersReducedMotion || !inView) {
      lastTimeRef.current = null;
      return;
    }

    let rafId: number;
    const speed = isMobile ? 0.2 : 0.26;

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
  }, [isPaused, isModalOpen, prefersReducedMotion, inView, isMobile, total]);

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
    didDrag.current = false;
    setIsPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current !== null) {
      const diff = e.clientX - dragStartX.current;
      if (Math.abs(diff) > 12) {
        didDrag.current = true;
      }
      if (Math.abs(diff) > 36) {
        if (diff > 0) goPrev();
        else goNext();
      }
      dragStartX.current = null;
    }
    setIsPaused(false);
  };

  const getOffset = (index: number) => {
    let diff = index - phase;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      ref={inViewRef}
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
      {/* Unified Continuous Curved 3D Stage (Desktop + Responsive Mobile) */}
      <div
        className="flex relative h-[390px] sm:h-[420px] md:h-[460px] items-center justify-center overflow-hidden"
        style={{ perspective: isMobile ? "950px" : "1400px" }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {projects.map((project, index) => {
            const offset = getOffset(index);
            const absOffset = Math.abs(offset);
            const isCenter = absOffset < 0.45;

            const xStep = isMobile ? 175 : 285;
            const zStep = isMobile ? 105 : 135;
            const rotStep = isMobile ? 18 : 20;

            const translateX = offset * xStep;
            const translateZ = -absOffset * zStep;
            const rotateY = offset * -rotStep;
            const scale = Math.max(0.68, 1 - absOffset * 0.14);
            const opacity = Math.max(0.3, 1 - absOffset * 0.28);
            const zIndex = Math.round(30 - absOffset * 10);

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (didDrag.current) return;
                  onSelectProject(project, index);
                }}
                className="absolute w-[250px] sm:w-[310px] md:w-[370px] rounded-2xl border bg-[#0E0E11]/88 backdrop-blur-md p-3.5 md:p-4 cursor-pointer"
                style={{
                  transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  willChange: "transform, opacity",
                  borderColor: isCenter ? "rgba(103,232,249,0.55)" : "rgba(255,255,255,0.18)",
                  boxShadow: isCenter
                    ? "0 20px 50px rgba(0,0,0,0.7), 0 0 24px rgba(103,232,249,0.15), 0 0 0 1px rgba(103,232,249,0.35)"
                    : "0 12px 32px rgba(0,0,0,0.45)",
                  WebkitBoxReflect: isMobile
                    ? "below 8px linear-gradient(to bottom, transparent 58%, rgba(0,0,0,0.14) 100%)"
                    : "below 10px linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.18) 100%)",
                }}
              >
                {/* Visual Preview */}
                <div className="relative h-36 sm:h-44 md:h-48 rounded-xl overflow-hidden border border-white/[0.08] bg-[#070709] mb-3 md:mb-4 flex items-center justify-center">
                  {project.imageSrc ? (
                    <img
                      src={project.imageSrc}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-white/[0.04] via-[#09090B] to-cyan-950/20">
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
                <div className="px-0.5 space-y-1.5 md:space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-cyan-300/80">
                      {project.number}
                    </span>
                    <span className="text-[9px] md:text-[10px] uppercase tracking-wider text-white/45 truncate">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-white truncate">
                    {project.title}
                  </h3>
                  <p className="text-[11px] md:text-xs text-[#8E8E8E] line-clamp-2 leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="pt-0.5 flex items-center justify-between">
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

      {/* Controls & Indicators (44x44 touch targets) */}
      <div className="flex items-center justify-center gap-4 mt-6 md:mt-8">
        <button
          onClick={goPrev}
          aria-label="Previous project"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:text-white hover:border-white/25 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setPhase(idx)}
              aria-label={`Go to ${p.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex ? "w-6 bg-cyan-300/85" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          aria-label="Next project"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:text-white hover:border-white/25 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
