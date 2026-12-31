import { useEffect, useState } from "react";

interface OpeningIntroProps {
  onComplete: () => void;
}

const LETTERS = "Mohd Talha Shaikh".split("");

// Deterministic corner offsets so letters fly in from all 4 corners
const CORNER_OFFSETS = [
  { x: "-38vw", y: "-32vh" },
  { x: "32vw", y: "-28vh" },
  { x: "-30vw", y: "30vh" },
  { x: "36vw", y: "26vh" },
  { x: "-22vw", y: "-36vh" },
  { x: "26vw", y: "34vh" },
  { x: "-42vw", y: "12vh" },
  { x: "40vw", y: "-14vh" },
];

export const OpeningIntro = ({ onComplete }: OpeningIntroProps) => {
  const [stage, setStage] = useState<"scatter" | "assemble" | "frame" | "open">("scatter");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      onComplete();
      return;
    }

    const t0 = setTimeout(() => setStage("assemble"), 60);
    const t1 = setTimeout(() => setStage("frame"), 750);
    const t2 = setTimeout(() => setStage("open"), 1650);
    const t3 = setTimeout(() => onComplete(), 2250);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#050505] overflow-hidden transition-opacity duration-500 ${
        stage === "open" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      {/* Blueprint grid */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          stage === "frame" || stage === "open" ? "opacity-100" : "opacity-15"
        }`}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Expanding cyan ring */}
      <div
        className="absolute w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full border transition-all duration-700 ease-out"
        style={{
          borderColor:
            stage === "frame" ? "rgba(103,232,249,0.5)" : "rgba(103,232,249,0.06)",
          transform:
            stage === "scatter" || stage === "assemble"
              ? "scale(0.6)"
              : stage === "frame"
              ? "scale(1)"
              : "scale(1.45)",
          boxShadow:
            stage === "frame" ? "0 0 48px rgba(103,232,249,0.14)" : "none",
        }}
      />

      {/* Center block that frames the name and then opens */}
      <div
        className="relative px-8 py-10 md:px-14 md:py-12 rounded-2xl border text-center transition-all duration-500 ease-out"
        style={{
          background: stage === "frame" ? "rgba(14,14,18,0.92)" : "transparent",
          borderColor:
            stage === "frame" ? "rgba(103,232,249,0.45)" : "rgba(255,255,255,0)",
          transform: stage === "open" ? "scale(1.18)" : "scale(1)",
          boxShadow:
            stage === "frame" ? "0 24px 80px rgba(0,0,0,0.85)" : "none",
        }}
      >
        {/* Corner hairlines */}
        {stage === "frame" && (
          <>
            <span className="absolute -top-px -left-px w-4 h-4 border-t border-l border-cyan-300/80 rounded-tl-2xl" />
            <span className="absolute -top-px -right-px w-4 h-4 border-t border-r border-cyan-300/80 rounded-tr-2xl" />
            <span className="absolute -bottom-px -left-px w-4 h-4 border-b border-l border-cyan-300/80 rounded-bl-2xl" />
            <span className="absolute -bottom-px -right-px w-4 h-4 border-b border-r border-cyan-300/80 rounded-br-2xl" />
          </>
        )}

        {/* Kinetic letters flying in from corners */}
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white flex flex-wrap justify-center">
          {LETTERS.map((char, i) => {
            const offset = CORNER_OFFSETS[i % CORNER_OFFSETS.length];
            const isScattered = stage === "scatter";
            return (
              <span
                key={i}
                className="inline-block transition-all duration-700 ease-out"
                style={{
                  transform: isScattered
                    ? `translate(${offset.x}, ${offset.y}) scale(1.25)`
                    : "translate(0, 0) scale(1)",
                  opacity: isScattered ? 0.15 : 1,
                  transitionDelay: `${(i % 5) * 35}ms`,
                  width: char === " " ? "0.35em" : "auto",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </h1>

        <p
          className="mt-3 text-xs md:text-sm text-cyan-300/85 uppercase tracking-[0.22em] transition-all duration-500"
          style={{
            opacity: stage === "frame" ? 1 : 0,
            transform: stage === "frame" ? "translateY(0)" : "translateY(8px)",
          }}
        >
          AI &amp; ML · Full-Stack Engineering
        </p>
      </div>

      {/* Skip button */}
      <button
        onClick={onComplete}
        className="absolute bottom-8 right-8 text-xs uppercase tracking-widest text-white/40 hover:text-white/80 transition-colors"
      >
        Skip
      </button>
    </div>
  );
};
