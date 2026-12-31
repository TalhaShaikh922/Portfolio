import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Home, User, Code2, FolderKanban, MoreHorizontal } from "lucide-react";

/* ─── SVG icon components (no external dep needed) ─── */
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
    <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.483
      0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462
      -.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832
      .092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688
      -.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0
      0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595
      1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012
      2.747 0 .268.18.58.688.482C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136
      2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267
      5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782
      13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24
      1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
  </svg>
);

/* ─── Magnetic button wrapper ─── */
const MagneticButton = ({
  children,
  className = "",
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.28;
    const dy = (e.clientY - cy) * 0.28;
    el.style.transform = `translate(${dx}px, ${dy}px) scale(1.06)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = "translate(0,0) scale(1)";
  }, []);

  return (
    <div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </div>
  );
};

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = [
        "home",
        "about",
        "skills",
        "experience",
        "projects",
        "publications",
        "education",
        "hobbies",
        "contact",
      ];
      const scrollY = window.scrollY + 150;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home",       href: "#home",         id: "home" },
    { name: "About",      href: "#about",        id: "about" },
    { name: "Skills",     href: "#skills",       id: "skills" },
    { name: "Experience", href: "#experience",   id: "experience" },
    { name: "Skills",   href: "#skills",       id: "skills" },
    { name: "Projects", href: "#projects",     id: "projects" },
    { name: "Research", href: "#publications", id: "publications" },
    { name: "Contact",  href: "#contact",      id: "contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const isActive = (id: string) => activeSection === id;

  return (
    <>
    <header className="navbar-host">
      {/* ── MAIN PILL ── */}
      <nav
        className={`navbar-pill ${isScrolled ? "navbar-pill--scrolled" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="navbar-inner">
          {/* ── LEFT: logo ── */}
          <a
            href="#home"
            id="nav-logo"
            className="navbar-logo"
            onClick={(e) => { e.preventDefault(); scrollToSection("#home"); }}
            aria-label="Go to top"
          >
            <span className="navbar-logo__badge">
              <span className="navbar-logo__text">AI</span>
              <span className="navbar-logo__ring" aria-hidden="true" />
            </span>
            <span className="navbar-logo__wordmark">
              <span className="navbar-logo__name">Talha Shaikh</span>
              <span className="navbar-logo__role">AI &amp; ML Engineer</span>
            </span>
          </a>

          {/* ── CENTER: links ── */}
          <div className="navbar-links" role="list">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                id={`nav-link-${item.id}`}
                role="listitem"
                className={`navbar-link ${isActive(item.id) ? "navbar-link--active" : ""}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                aria-current={isActive(item.id) ? "page" : undefined}
              >
                <span className="navbar-link__label">{item.name}</span>
                {isActive(item.id) && (
                  <span className="navbar-link__dot" aria-hidden="true" />
                )}
              </a>
            ))}
          </div>

          {/* ── RIGHT: actions ── */}
          <div className="navbar-actions">
            {/* Social icons */}
            <div className="navbar-socials">
              <MagneticButton>
                <a
                  href="https://github.com"
                  id="nav-github"
                  target="_blank"
                  rel="noreferrer"
                  className="navbar-icon-btn"
                  aria-label="GitHub profile"
                >
                  <GitHubIcon />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="https://linkedin.com"
                  id="nav-linkedin"
                  target="_blank"
                  rel="noreferrer"
                  className="navbar-icon-btn"
                  aria-label="LinkedIn profile"
                >
                  <LinkedInIcon />
                </a>
              </MagneticButton>
            </div>

            {/* Resume CTA */}
            <MagneticButton className="hidden sm:block">
              <a
                href="/resume.pdf"
                id="nav-resume"
                className="navbar-resume-btn"
                aria-label="Download resume"
              >
                <span className="navbar-resume-btn__inner">
                  <span className="navbar-resume-btn__shine" aria-hidden="true" />
                  Resume
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="navbar-resume-btn__arrow"
                    aria-hidden="true"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </MagneticButton>

            {/* Mobile hamburger */}
            <button
              id="nav-mobile-toggle"
              className="navbar-hamburger lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <span className={`navbar-hamburger__icon ${isMobileMenuOpen ? "is-open" : ""}`}>
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </span>
            </button>
          </div>
        </div>

        {/* ── MOBILE DRAWER ── */}
        <div
          className={`navbar-drawer ${isMobileMenuOpen ? "navbar-drawer--open" : ""}`}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="navbar-drawer__links">
            {navItems.map((item, i) => (
              <a
                key={item.name}
                href={item.href}
                id={`nav-mobile-${item.id}`}
                className={`navbar-drawer__link ${isActive(item.id) ? "navbar-drawer__link--active" : ""}`}
                style={{ "--delay": `${i * 40}ms` } as React.CSSProperties}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
              >
                <span className="navbar-drawer__link-dot" aria-hidden="true" />
                {item.name}
                {isActive(item.id) && (
                  <span className="navbar-drawer__active-badge">Active</span>
                )}
              </a>
            ))}
          </div>

          <div className="navbar-drawer__footer">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="navbar-icon-btn"
              aria-label="GitHub"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="navbar-icon-btn"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a href="/resume.pdf" className="navbar-resume-btn flex-1">
              <span className="navbar-resume-btn__inner">
                <span className="navbar-resume-btn__shine" aria-hidden="true" />
                Resume
              </span>
            </a>
          </div>
        </div>
      </nav>
    </header>

    {/* Mobile Floating Glass Navigation Dock */}
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-md"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      {isMoreOpen && (
        <div
          className="mb-2.5 p-3 rounded-2xl border border-white/[0.12] bg-[#0B0B0F]/90 backdrop-blur-2xl grid grid-cols-3 gap-2"
          style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.8)" }}
        >
          {[
            { name: "Experience", href: "#experience" },
            { name: "Leadership", href: "#leadership" },
            { name: "Research", href: "#research" },
            { name: "Publications", href: "#publications" },
            { name: "Education", href: "#education" },
            { name: "Contact", href: "#contact" },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setIsMoreOpen(false);
                const el = document.querySelector(item.href);
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="min-h-[44px] px-2 py-2 rounded-xl text-xs font-medium text-white/80 hover:text-white active:scale-95 hover:bg-white/[0.06] border border-white/[0.07] transition-all"
            >
              {item.name}
            </button>
          ))}
        </div>
      )}

      <div
        className="flex items-center justify-around px-2 py-1.5 rounded-full border border-white/[0.14] bg-[#0B0B0F]/75 backdrop-blur-2xl"
        style={{
          boxShadow: "0 12px 40px rgba(0,0,0,0.75), 0 0 20px rgba(103,232,249,0.06)",
        }}
      >
        {[
          { name: "Home", href: "#home", id: "home", icon: Home },
          { name: "About", href: "#about", id: "about", icon: User },
          { name: "Skills", href: "#skills", id: "skills", icon: Code2 },
          { name: "Projects", href: "#projects", id: "projects", icon: FolderKanban },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setIsMoreOpen(false);
                const el = document.querySelector(item.href);
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-2.5 rounded-full active:scale-95 transition-all ${
                active ? "text-cyan-300 bg-cyan-400/10" : "text-white/60 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </button>
          );
        })}

        <button
          onClick={() => setIsMoreOpen((v) => !v)}
          aria-expanded={isMoreOpen}
          aria-label="More sections"
          className={`min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-2.5 rounded-full active:scale-95 transition-all ${
            isMoreOpen ? "text-cyan-300 bg-cyan-400/10" : "text-white/60 hover:text-white"
          }`}
        >
          <MoreHorizontal className="w-4 h-4" />
          <span className="text-[10px] font-medium">More</span>
        </button>
      </div>
    </nav>
    </>
  );
};
