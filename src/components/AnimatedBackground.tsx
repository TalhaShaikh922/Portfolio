import { useEffect, useRef } from "react";

export const AnimatedBackground = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    // Only on non-touch / desktop
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId: number;
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let tx = cx, ty = cy;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const animate = () => {
      // Smooth follow — lerp toward target
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      if (el) {
        el.style.transform = `translate(${cx - 400}px, ${cy - 400}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{ zIndex: 0, background: "#050505" }}
    >
      {/* ── NOISE TEXTURE (SVG feTurbulence, ultra-light) ── */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.018, mixBlendMode: "overlay" }}
      >
        <filter id="bg-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#bg-noise)" />
      </svg>

      {/* ── LAYER 1 — Cyan aurora, top-left, 50s ── */}
      <div
        style={{
          position: "absolute",
          width: "110vw",
          height: "80vh",
          top: "-20%",
          left: "-15%",
          background:
            "radial-gradient(ellipse 70% 60% at 40% 40%, rgba(103,232,249,0.055) 0%, transparent 70%)",
          filter: "blur(90px)",
          animation: "bg-drift-1 50s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      {/* ── LAYER 2 — Violet aurora, bottom-right, 40s ── */}
      <div
        style={{
          position: "absolute",
          width: "100vw",
          height: "90vh",
          bottom: "-25%",
          right: "-10%",
          background:
            "radial-gradient(ellipse 65% 70% at 60% 55%, rgba(167,139,250,0.045) 0%, transparent 68%)",
          filter: "blur(110px)",
          animation: "bg-drift-2 60s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      {/* ── LAYER 3 — White ambient center pulse, 35s ── */}
      <div
        style={{
          position: "absolute",
          width: "80vw",
          height: "60vh",
          top: "20%",
          left: "10%",
          background:
            "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(255,255,255,0.022) 0%, transparent 65%)",
          filter: "blur(100px)",
          animation: "bg-drift-3 38s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      {/* ── LAYER 4 — Deep cyan, mid-right, 45s ── */}
      <div
        style={{
          position: "absolute",
          width: "70vw",
          height: "70vh",
          top: "30%",
          right: "-5%",
          background:
            "radial-gradient(ellipse 50% 60% at 55% 45%, rgba(34,211,238,0.03) 0%, transparent 65%)",
          filter: "blur(120px)",
          animation: "bg-drift-4 55s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      {/* ── LAYER 5 — Soft indigo, bottom-left, 45s (reverse) ── */}
      <div
        style={{
          position: "absolute",
          width: "90vw",
          height: "75vh",
          bottom: "-10%",
          left: "-5%",
          background:
            "radial-gradient(ellipse 60% 55% at 35% 60%, rgba(99,102,241,0.035) 0%, transparent 68%)",
          filter: "blur(100px)",
          animation: "bg-drift-1 45s ease-in-out infinite reverse",
          willChange: "transform",
          animationDelay: "-20s",
        }}
      />

      {/* ── CURSOR-REACTIVE GLOW (desktop only) ── */}
      <div
        ref={cursorRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "800px",
          height: "800px",
          background:
            "radial-gradient(circle, rgba(103,232,249,0.028) 0%, transparent 65%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          willChange: "transform",
        }}
      />

      {/* ── VIGNETTE ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 120% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── KEYFRAME DEFINITIONS ── */}
      <style>{`
        @keyframes bg-drift-1 {
          0%   { transform: translate(0px,   0px)   scale(1);     }
          20%  { transform: translate(50px,  -40px) scale(1.04);  }
          40%  { transform: translate(-30px, 60px)  scale(0.97);  }
          60%  { transform: translate(70px,  30px)  scale(1.06);  }
          80%  { transform: translate(-40px, -20px) scale(0.98);  }
          100% { transform: translate(0px,   0px)   scale(1);     }
        }
        @keyframes bg-drift-2 {
          0%   { transform: translate(0px,   0px)   scale(1);     }
          25%  { transform: translate(-60px, 40px)  scale(1.05);  }
          50%  { transform: translate(40px,  -50px) scale(0.96);  }
          75%  { transform: translate(-20px, 70px)  scale(1.03);  }
          100% { transform: translate(0px,   0px)   scale(1);     }
        }
        @keyframes bg-drift-3 {
          0%   { transform: translate(0px,   0px)   scale(1);    }
          33%  { transform: translate(40px,  50px)  scale(1.07); }
          66%  { transform: translate(-50px, -30px) scale(0.95); }
          100% { transform: translate(0px,   0px)   scale(1);    }
        }
        @keyframes bg-drift-4 {
          0%   { transform: translate(0px,   0px)   scale(1);    }
          30%  { transform: translate(-35px, -55px) scale(1.04); }
          60%  { transform: translate(55px,  35px)  scale(0.97); }
          100% { transform: translate(0px,   0px)   scale(1);    }
        }
      `}</style>
    </div>
  );
};
