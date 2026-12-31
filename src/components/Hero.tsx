import { useEffect, useState, lazy, Suspense } from "react";
import { Download } from "lucide-react";
import profileImage from "@/assets/profile.png";
import { ChatBot } from "./ChatBot";

const HeroScene = lazy(() =>
  import("./HeroScene").then((m) => ({ default: m.HeroScene }))
);

export const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const titles = [
    "AI/ML Engineer",
    "Full-Stack Developer",
    "UI/UX Designer",
    "Problem Solver",
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Typewriter
  useEffect(() => {
    const currentTitle = titles[currentTitleIndex];
    if (!isDeleting && charIndex < currentTitle.length) {
      const t = setTimeout(() => {
        setDisplayText(currentTitle.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 95);
      return () => clearTimeout(t);
    } else if (!isDeleting && charIndex === currentTitle.length) {
      const t = setTimeout(() => setIsDeleting(true), 2200);
      return () => clearTimeout(t);
    } else if (isDeleting && charIndex > 0) {
      const t = setTimeout(() => {
        setDisplayText(currentTitle.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 45);
      return () => clearTimeout(t);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setCurrentTitleIndex((currentTitleIndex + 1) % titles.length);
    }
  }, [charIndex, isDeleting, currentTitleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── 3D Premium Background Scene ── */}
      <Suspense fallback={null}>
        <div className="hero-3d-layer">
          <HeroScene />
        </div>
      </Suspense>

      {/* Content grid */}
      <div
        className={`relative z-10 container mx-auto px-4 transition-all duration-700 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-28">

          {/* Left — Photo */}
          <div className="relative order-2 lg:order-1 flex justify-center">
            <div className="relative w-full max-w-[420px]">
              {/* Ambient glow behind photo */}
              <div
                className="absolute inset-8 rounded-2xl blur-3xl"
                style={{ background: 'radial-gradient(ellipse, rgba(103,232,249,0.08) 0%, transparent 70%)' }}
              />

              {/* Photo frame */}
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
                  animation: 'scale-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                  opacity: 0,
                  animationDelay: '0.2s',
                }}
              >
                <img
                  src={profileImage}
                  alt="Mohd Talha Shaikh — Computer Engineering Student | AI & ML Enthusiast | Full-Stack Developer"
                  className="w-full h-auto object-cover object-top scale-150"
                />
                {/* Bottom gradient fade */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(5,5,5,0.4) 0%, transparent 60%)' }}
                />
              </div>
            </div>
          </div>

          {/* Right — Text content */}
          <div className="order-1 lg:order-2 space-y-8">
            {/* Label */}
            <div
              className="section-label"
              style={{
                opacity: 0,
                animation: 'fade-in 0.5s ease-out 0.1s forwards',
              }}
            >
              Portfolio · 2026
            </div>

            {/* Name */}
            <div
              style={{
                opacity: 0,
                animation: 'blur-in 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards',
              }}
            >
              <h1 className="heading-xl name-gold leading-[1.05]">
                Mohd Talha<br />Shaikh
              </h1>
            </div>

            {/* Typewriter role + Professional headline */}
            <div
              className="space-y-2"
              style={{
                opacity: 0,
                animation: 'fade-in 0.5s ease-out 0.35s forwards',
              }}
            >
              <p className="text-xl md:text-2xl font-medium h-8 flex items-center" style={{ color: 'rgba(103,232,249,0.9)' }}>
                {displayText}
                <span className="animate-blink border-r-2 ml-0.5 h-6" style={{ borderColor: 'rgba(103,232,249,0.7)' }} />
              </p>
              <p className="text-sm md:text-base font-medium" style={{ color: '#BDBDBD' }}>
                Computer Engineering Student | AI &amp; ML Enthusiast | Full-Stack Developer
              </p>
            </div>

            {/* Bio */}
            <div
              className="text-base md:text-lg leading-relaxed max-w-xl space-y-3"
              style={{
                color: '#8E8E8E',
                opacity: 0,
                animation: 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.45s forwards',
              }}
            >
              <p>
                I'm a final-year Computer Engineering student specialising in Artificial Intelligence and Machine Learning, with an interest in building practical software solutions and intelligent applications.
              </p>
              <p>
                I work across frontend development, backend systems and AI/ML, combining technical problem-solving with a focus on creating useful, user-oriented products.
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap gap-3"
              style={{
                opacity: 0,
                animation: 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.55s forwards',
              }}
            >
              <button
                className="btn-glass"
                style={{ color: 'rgba(103,232,249,0.95)', borderColor: 'rgba(103,232,249,0.3)', background: 'rgba(103,232,249,0.08)' }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Projects
              </button>

              <button
                className="btn-glass"
                onClick={() => window.open('https://github.com/TalhaShaikh922', '_blank')}
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                  alt="GitHub"
                  className="h-4 w-4 invert opacity-70"
                />
                GitHub
              </button>

              <button
                className="btn-glass"
                onClick={() => window.open('https://www.linkedin.com/in/shaikh-mohd-talha-2b634b28a', '_blank')}
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                  alt="LinkedIn"
                  className="h-4 w-4"
                />
                LinkedIn
              </button>

              <button
                className="btn-glass"
                style={{ color: 'rgba(103,232,249,0.9)', borderColor: 'rgba(103,232,249,0.2)' }}
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/Resume-Talha-Shaikh.pdf';
                  link.download = 'Talha-Shaikh-Resume.pdf';
                  link.click();
                }}
              >
                <Download className="h-4 w-4" />
                Resume
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* AI Assistant — minimal dark robot widget */}
      <div className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-40">
        <div
          className="relative cursor-pointer group"
          onClick={() => setIsChatOpen(true)}
          title="Ask Talha's AI assistant"
        >
          {/* Robot */}
          <div className="relative w-[72px] h-[88px] animate-robot-breathe">
            {/* Soft glow */}
            <div
              className="absolute inset-0 rounded-2xl blur-xl"
              style={{ background: 'rgba(103,232,249,0.08)' }}
            />

            {/* Head */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[58px] h-[52px] rounded-t-2xl rounded-b-lg"
              style={{
                background: 'linear-gradient(160deg, #1C1C1E 0%, #141414 100%)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {/* Face screen */}
              <div
                className="absolute top-2 left-2 right-2 h-7 rounded-lg overflow-hidden"
                style={{ background: '#0A0A0A' }}
              >
                <div
                  className="absolute inset-0 animate-scan"
                  style={{ background: 'linear-gradient(to bottom, transparent, rgba(103,232,249,0.15), transparent)' }}
                />
                {/* Eyes */}
                <div className="flex gap-3 justify-center mt-1.5">
                  {[0, 0.15].map((delay, i) => (
                    <div key={i} className="relative w-2.5 h-2.5">
                      <div
                        className="absolute inset-0 rounded-full animate-pulse"
                        style={{ background: 'rgba(103,232,249,0.9)', boxShadow: '0 0 8px rgba(103,232,249,0.8)', animationDelay: `${delay}s` }}
                      />
                      <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white rounded-full opacity-80" />
                    </div>
                  ))}
                </div>
                {/* Mouth bars */}
                <div className="flex justify-center mt-1.5 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-0.5 bg-[rgba(103,232,249,0.6)] rounded-full animate-voice-bar"
                      style={{ height: '3px', animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              </div>
              {/* Antenna */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="w-0.5 h-4 mx-auto" style={{ background: 'rgba(255,255,255,0.2)' }} />
                <div
                  className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full animate-ping-slow"
                  style={{ background: 'rgba(103,232,249,0.7)', boxShadow: '0 0 8px rgba(103,232,249,0.9)' }}
                />
              </div>
              {/* Ear pieces */}
              <div className="absolute top-3 -left-1 w-1.5 h-3.5 rounded-l-full" style={{ background: 'rgba(255,255,255,0.08)' }} />
              <div className="absolute top-3 -right-1 w-1.5 h-3.5 rounded-r-full" style={{ background: 'rgba(255,255,255,0.08)' }} />
            </div>

            {/* Body */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50px] h-9 rounded-b-xl"
              style={{
                background: 'linear-gradient(160deg, #1A1A1C 0%, #111113 100%)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full flex items-center justify-center" style={{ background: '#0A0A0A' }}>
                <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'rgba(103,232,249,0.8)', boxShadow: '0 0 6px rgba(103,232,249,0.8)' }} />
              </div>
            </div>

            {/* Waving arm */}
            <div className="absolute bottom-3 -right-2.5 origin-bottom-left animate-wave">
              <div className="w-1.5 h-5 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} />
            </div>
          </div>

          {/* Tooltip */}
          <div
            className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg text-xs text-white/70 whitespace-nowrap pointer-events-none"
            style={{
              background: 'rgba(17,17,17,0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              opacity: 0,
              transition: 'opacity 0.2s ease',
            }}
          >
            Ask me anything
          </div>

          <style>{`
            .group:hover > div:last-child { opacity: 1 !important; }
          `}</style>
        </div>
      </div>

      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </section>
  );
};
