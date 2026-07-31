import { useState, useEffect, useCallback } from "react";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github, X, ChevronRight, Layers, BookOpen, CheckCircle2, FlaskConical } from "lucide-react";

/* ─────────────────────────────────────────────────────────
   TECH BADGE CONFIG
───────────────────────────────────────────────────────── */
const TECH_META: Record<string, { logo: string; color: string }> = {
  Python:        { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",          color: "rgba(55,118,171,0.15)"  },
  PyTorch:       { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",         color: "rgba(238,76,44,0.12)"   },
  Streamlit:     { logo: "https://streamlit.io/images/brand/streamlit-mark-color.svg",                              color: "rgba(255,75,75,0.12)"   },
  NumPy:         { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",            color: "rgba(74,144,226,0.12)"  },
  NiBabel:       { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",          color: "rgba(103,232,249,0.10)" },
  ReportLab:     { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",          color: "rgba(196,181,253,0.10)" },
  React:         { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",            color: "rgba(97,218,251,0.12)"  },
  "Tailwind CSS":{ logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",color: "rgba(56,189,248,0.12)"  },
  JavaScript:    { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",  color: "rgba(247,220,111,0.12)" },
  HTML5:         { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",            color: "rgba(228,77,38,0.12)"   },
  CSS3:          { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",              color: "rgba(38,77,228,0.12)"   },
  Flask:         { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",            color: "rgba(255,255,255,0.08)" },
  HTML:          { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",            color: "rgba(228,77,38,0.12)"   },
  CSS:           { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",              color: "rgba(38,77,228,0.12)"   },
  "Machine Learning":       { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "rgba(103,232,249,0.10)" },
  "Artificial Intelligence":{ logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "rgba(196,181,253,0.10)" },
  "Recommendation Systems": { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "rgba(134,239,172,0.10)" },
  "Geospatial Technologies":{ logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "rgba(103,232,249,0.10)" },
  "Blockchain (Conceptual)":{ logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "rgba(247,220,111,0.10)" },
  GIS:                      { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "rgba(134,239,172,0.10)" },
  "Geospatial Analytics":   { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "rgba(103,232,249,0.10)" },
  "Remote Sensing":         { logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "rgba(196,181,253,0.10)" },
};

function TechBadge({ name }: { name: string }) {
  const meta = TECH_META[name] ?? { logo: null, color: "rgba(255,255,255,0.06)" };
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium text-white/70 border border-white/[0.08] transition-all duration-200 hover:text-white hover:border-white/20"
      style={{ background: meta.color }}
    >
      {meta.logo && (
        <img
          src={meta.logo}
          alt={name}
          className="w-3 h-3 object-contain"
          loading="lazy"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      )}
      {name}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────
   STATUS BADGE
───────────────────────────────────────────────────────── */
function StatusBadge({ status }: { status: string }) {
  const isResearch = status === "Research Project";
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest border"
      style={
        isResearch
          ? { background: "rgba(196,181,253,0.1)", color: "rgba(196,181,253,0.9)", borderColor: "rgba(196,181,253,0.2)" }
          : { background: "rgba(134,239,172,0.08)", color: "rgba(134,239,172,0.9)", borderColor: "rgba(134,239,172,0.2)" }
      }
    >
      {isResearch ? <BookOpen className="w-2.5 h-2.5" /> : <CheckCircle2 className="w-2.5 h-2.5" />}
      {status}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────
   PROJECT DATA
───────────────────────────────────────────────────────── */
interface ProjectData {
  id: number;
  title: string;
  category: string;
  tagline: string;
  description: string;
  overview: string;
  problem: string;
  role: string;
  keyFeatures: string[];
  technologies: string[];
  approach: string;
  challenges: string;
  outcome: string;
  status: string;
  accent: string;
  accentMuted: string;
  repoUrl?: string;
  demoUrl?: string;
  isResearch?: boolean;
}

const PROJECTS: ProjectData[] = [
  {
    id: 1,
    title: "Alzheimer's Detection Using MRI",
    category: "Artificial Intelligence • Deep Learning • Medical Imaging",
    tagline: "AI-powered MRI diagnosis with automated PDF reporting",
    description:
      "Web application that detects Alzheimer's disease from MRI brain scans using deep learning. Processes .nii files, displays confidence scores, and generates professional PDF medical reports.",
    overview:
      "An AI-powered web application developed to detect Alzheimer's disease from MRI brain scans using deep learning. The application processes MRI (.nii) files, predicts whether Alzheimer's is detected, displays confidence scores, and generates a professional PDF report.",
    problem:
      "Detect Alzheimer's disease from MRI scans using deep learning while providing an accessible web interface for prediction and reporting.",
    role:
      "Designed and integrated the deep learning model into a Streamlit web application, implemented MRI preprocessing, prediction workflow, and automated PDF report generation.",
    keyFeatures: [
      "MRI (.nii) file upload and preprocessing",
      "Deep Learning model inference",
      "Confidence score visualization",
      "Automated PDF medical report generation",
      "Interactive Streamlit web interface",
    ],
    technologies: ["Python", "PyTorch", "Streamlit", "NumPy", "NiBabel", "ReportLab"],
    approach:
      "The trained deep learning model was integrated into a Streamlit application. MRI scans are preprocessed before prediction, and the prediction results are displayed with confidence scores and downloadable reports.",
    challenges:
      "Handling the nuances of medical MRI data preprocessing, ensuring model inference accuracy, and generating structured, professional PDF reports within a web application context.",
    outcome:
      "Strengthened knowledge of medical image processing, deep learning integration, and AI-based healthcare applications.",
    status: "Completed",
    accent: "rgba(103,232,249,0.8)",
    accentMuted: "rgba(103,232,249,0.06)",
    repoUrl: "https://github.com/TalhaShaikh922/Alzheimer-s-MRI-Prediction-System.git",
  },
  {
    id: 2,
    title: "Natural Essence – Body Scrub E-commerce",
    category: "Full Stack Web Development • E-commerce",
    tagline: "Responsive e-commerce experience for a skincare brand",
    description:
      "A responsive e-commerce website for a skincare brand featuring a modern shopping experience, product catalog, cart interface, and clean user interface built with React and Tailwind CSS.",
    overview:
      "A responsive e-commerce website developed for a skincare brand with a modern shopping experience and clean user interface.",
    problem:
      "Build a responsive product showcase and shopping experience for a skincare brand.",
    role:
      "Designed and developed reusable frontend components and responsive layouts.",
    keyFeatures: [
      "Product catalog with organized categories",
      "Detailed product pages",
      "Shopping cart interface",
      "Fully responsive UI across devices",
      "Smooth animations and transitions",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"],
    approach:
      "Built using reusable React components and Tailwind CSS with emphasis on responsive design and maintainability.",
    challenges:
      "Achieving a clean, modern e-commerce UI with smooth responsiveness while keeping components reusable and maintainable across the project.",
    outcome:
      "Improved frontend architecture and UI/UX development skills through real-world e-commerce design.",
    status: "Completed",
    accent: "rgba(196,181,253,0.8)",
    accentMuted: "rgba(196,181,253,0.06)",
  },
  {
    id: 3,
    title: "AI Medicine Advisor",
    category: "Artificial Intelligence • Healthcare Web Application",
    tagline: "Symptom-based healthcare guidance with Flask backend",
    description:
      "Locally hosted healthcare web application providing medicine recommendations, daily routines, precautions, and natural health guidance based on selected symptoms.",
    overview:
      "A locally hosted healthcare web application that provides medicine recommendations, daily routines, precautions, and natural health guidance based on selected symptoms.",
    problem:
      "Assist users with basic healthcare guidance through symptom-based recommendations.",
    role:
      "Developed the backend logic and user interface for symptom-based healthcare suggestions.",
    keyFeatures: [
      "Interactive symptom selection interface",
      "Medicine recommendation engine",
      "Daily routine suggestions",
      "Precaution and safety guidance",
      "Natural health recommendations",
    ],
    technologies: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
    approach:
      "Implemented predefined healthcare logic with a Flask backend and responsive frontend, ensuring accurate and structured recommendation output.",
    challenges:
      "Structuring healthcare recommendation logic to provide meaningful, safe, and organized guidance while maintaining a clean, accessible user interface.",
    outcome:
      "Enhanced backend integration skills and gained practical experience in healthcare-focused application development.",
    status: "Completed",
    accent: "rgba(134,239,172,0.8)",
    accentMuted: "rgba(134,239,172,0.05)",
  },
  {
    id: 4,
    title: "Smart Tourism Platform",
    category: "Research • Artificial Intelligence • Smart Tourism",
    tagline: "AI-driven intelligent tourism planning and recommendation research",
    description:
      "Research project exploring how Artificial Intelligence can improve eco and cultural tourism through intelligent planning, multilingual support, recommendation systems, and smart tourism concepts.",
    overview:
      "A research project exploring how Artificial Intelligence can improve eco and cultural tourism through intelligent planning, multilingual support, recommendation systems, and smart tourism concepts.",
    problem:
      "Research intelligent solutions for improving tourism experiences using AI technologies.",
    role:
      "Conducted research, system architecture planning, feature design, and implementation strategy.",
    keyFeatures: [
      "AI-based itinerary planning research",
      "Multilingual tourism assistance concepts",
      "Recommendation system design",
      "Tourist safety framework",
      "Local business promotion strategy",
    ],
    technologies: ["Artificial Intelligence", "Machine Learning", "Recommendation Systems", "Geospatial Technologies", "Blockchain (Conceptual)"],
    approach:
      "Conducted a structured research study on AI-driven tourism platforms, focusing on recommendation algorithms, multilingual capabilities, and geospatial integration.",
    challenges:
      "Identifying practical AI applications for diverse tourism scenarios while designing scalable, conceptually sound architectures for complex recommendation systems.",
    outcome:
      "Strengthened research methodology and large-scale AI system planning capabilities.",
    status: "Research Project",
    accent: "rgba(247,220,111,0.8)",
    accentMuted: "rgba(247,220,111,0.05)",
    isResearch: true,
  },
  {
    id: 5,
    title: "GIS-Based Green Space Optimization",
    category: "Research • GIS • Machine Learning",
    tagline: "Urban Heat Island mitigation through geospatial AI",
    description:
      "Research investigating how GIS and Machine Learning can optimize urban green spaces for reducing Urban Heat Island effects through geospatial analytics.",
    overview:
      "Research investigating how GIS and Machine Learning can optimize urban green spaces for reducing Urban Heat Island effects.",
    problem:
      "Study the use of GIS and AI for sustainable urban environmental planning.",
    role:
      "Performed literature review, framework design, and research documentation.",
    keyFeatures: [
      "Urban Heat Island analysis framework",
      "GIS-based spatial mapping",
      "Geospatial analytics methodology",
      "Green space optimization strategies",
      "Machine Learning integration approach",
    ],
    technologies: ["GIS", "Machine Learning", "Geospatial Analytics", "Remote Sensing"],
    approach:
      "Conducted a literature review of existing GIS and ML frameworks for urban heat analysis, then designed a conceptual optimization framework for green space placement.",
    challenges:
      "Synthesizing complex GIS literature with machine learning concepts and applying them to an urban environmental problem with limited real-world data access.",
    outcome:
      "Expanded knowledge of GIS applications, environmental analytics, and AI-driven research methodology.",
    status: "Research Project",
    accent: "rgba(103,232,249,0.7)",
    accentMuted: "rgba(103,232,249,0.05)",
    isResearch: true,
  },
  {
    id: 6,
    title: "Personal Portfolio Website",
    category: "Frontend Development • UI/UX Design",
    tagline: "Premium AI engineer portfolio with cinematic 3D hero",
    description:
      "A modern developer portfolio showcasing projects, research, and technical skills through a premium user experience with glassmorphism design, 3D animations, and responsive layout.",
    overview:
      "A modern developer portfolio showcasing projects, research, and technical skills through a premium user experience.",
    problem:
      "Create a professional portfolio that effectively represents my work and personal brand.",
    role:
      "Designed and developed the complete portfolio with a focus on UI/UX, responsiveness, and performance.",
    keyFeatures: [
      "Premium Hero section with 3D background",
      "Floating glassmorphism navigation",
      "Responsive layout across all devices",
      "Animated project showcase",
      "Skills visualization section",
      "Contact page with form integration",
      "Smooth scroll animations",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"],
    approach:
      "Built using reusable React components with emphasis on UI/UX principles, performance optimization, and responsive layouts.",
    challenges:
      "Balancing visual richness with performance, and designing a cohesive dark-themed design system that feels premium without being distracting.",
    outcome:
      "Represents personal brand while demonstrating frontend development and design skills to recruiters and hiring managers.",
    status: "Completed",
    accent: "rgba(196,181,253,0.8)",
    accentMuted: "rgba(196,181,253,0.06)",
  },
];

/* ─────────────────────────────────────────────────────────
   CATEGORY ICON
───────────────────────────────────────────────────────── */
function CategoryIcon({ isResearch }: { isResearch?: boolean }) {
  if (isResearch) return <BookOpen className="w-3 h-3" />;
  return <Layers className="w-3 h-3" />;
}

/* ─────────────────────────────────────────────────────────
   PROJECT CARD
───────────────────────────────────────────────────────── */
function ProjectCard({
  project,
  index,
  inView,
  onOpen,
}: {
  project: ProjectData;
  index: number;
  inView: boolean;
  onOpen: (p: ProjectData) => void;
}) {
  return (
    <div
      className={`transition-all duration-700`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <div
        className="group relative rounded-[22px] h-full flex flex-col overflow-hidden cursor-pointer"
        style={{
          background: "#0D0D0D",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.45)",
          transition: "border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "rgba(255,255,255,0.13)";
          el.style.transform = "translateY(-5px)";
          el.style.boxShadow = `0 20px 60px rgba(0,0,0,0.55), 0 0 0 1px ${project.accent.replace("0.8", "0.1")}`;
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "rgba(255,255,255,0.07)";
          el.style.transform = "translateY(0)";
          el.style.boxShadow = "0 4px 24px rgba(0,0,0,0.45)";
        }}
        onClick={() => onOpen(project)}
      >
        {/* Top accent gradient line */}
        <div
          className="h-px w-full flex-shrink-0"
          style={{ background: `linear-gradient(90deg, ${project.accent}, transparent 70%)` }}
        />

        {/* Card body */}
        <div className="p-6 flex flex-col flex-1 gap-4">

          {/* Row 1: category + status */}
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <span
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: project.accent.replace("0.8", "0.7") }}
            >
              <CategoryIcon isResearch={project.isResearch} />
              {project.isResearch ? "Research" : "Project"}
            </span>
            <StatusBadge status={project.status} />
          </div>

          {/* Row 2: title + tagline */}
          <div>
            <h3
              className="text-base font-bold text-white leading-snug mb-1.5 group-hover:text-white transition-colors duration-200"
              style={{ letterSpacing: "-0.01em" }}
            >
              {project.title}
            </h3>
            <p className="text-xs font-medium" style={{ color: project.accent.replace("0.8", "0.75") }}>
              {project.tagline}
            </p>
          </div>

          {/* Row 3: description */}
          <p className="text-sm leading-relaxed flex-1" style={{ color: "#8E8E8E" }}>
            {project.description}
          </p>

          {/* Row 4: tech badges */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.05]">
            {project.technologies.slice(0, 5).map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
            {project.technologies.length > 5 && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] text-white/40 border border-white/[0.06]" style={{ background: "rgba(255,255,255,0.03)" }}>
                +{project.technologies.length - 5}
              </span>
            )}
          </div>

          {/* Row 5: action buttons */}
          <div className="flex items-center justify-between pt-1">
            <button
              className="inline-flex items-center gap-1.5 text-xs font-semibold transition-all duration-200 hover:gap-2.5"
              style={{ color: project.accent.replace("0.8", "0.85") }}
              onClick={(e) => { e.stopPropagation(); onOpen(project); }}
              aria-label={`View details for ${project.title}`}
            >
              View Details
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex gap-1.5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 flex items-center justify-center rounded-xl border border-white/[0.08] text-white/40 hover:text-white/80 hover:border-white/20 transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  aria-label="View on GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 flex items-center justify-center rounded-xl border border-white/[0.08] text-white/40 hover:text-white/80 hover:border-white/20 transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  aria-label="Live demo"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   DETAIL MODAL
───────────────────────────────────────────────────────── */
function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/30">{label}</h4>
      {children}
    </div>
  );
}

function DetailModal({ project, onClose }: { project: ProjectData; onClose: () => void }) {
  /* Close on Escape */
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.82)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)" }}
      onClick={onClose}
    >
      {/* Panel */}
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] flex flex-col"
        style={{
          background: "rgba(10,10,10,0.98)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04) inset",
          animation: "modal-in 0.32s cubic-bezier(0.22,1,0.36,1) both",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Banner */}
        <div
          className="relative h-36 rounded-t-[28px] flex-shrink-0 overflow-hidden flex items-end p-6"
          style={{ background: `linear-gradient(135deg, ${project.accentMuted}, rgba(255,255,255,0.02))` }}
        >
          {/* Decorative accent line at top */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, ${project.accent}, transparent 70%)` }}
          />
          {/* Decorative glow orb */}
          <div
            className="absolute top-4 right-8 w-24 h-24 rounded-full blur-3xl"
            style={{ background: project.accent.replace("0.8", "0.08") }}
          />
          <div>
            <span
              className="text-[10px] font-semibold uppercase tracking-widest mb-2 block"
              style={{ color: project.accent.replace("0.8", "0.7") }}
            >
              {project.isResearch ? "Research Project" : "Project"}
            </span>
            <h2 className="text-xl font-bold text-white leading-tight" style={{ letterSpacing: "-0.015em" }}>
              {project.title}
            </h2>
          </div>
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/25 transition-all duration-200"
            style={{ background: "rgba(255,255,255,0.05)" }}
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-7 space-y-8">

          {/* Category + Status */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-white/40">{project.category}</span>
            <span className="text-white/20">·</span>
            <StatusBadge status={project.status} />
          </div>

          {/* Overview */}
          <Section label="Overview">
            <p className="text-sm leading-relaxed" style={{ color: "#BDBDBD" }}>{project.overview}</p>
          </Section>

          {/* Problem + Role in 2 columns on wide screens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Section label="Problem Statement">
              <p className="text-sm leading-relaxed" style={{ color: "#8E8E8E" }}>{project.problem}</p>
            </Section>
            <Section label="My Role">
              <p className="text-sm leading-relaxed" style={{ color: "#8E8E8E" }}>{project.role}</p>
            </Section>
          </div>

          {/* Key Features */}
          <Section label={project.isResearch ? "Research Focus" : "Key Features"}>
            <ul className="space-y-2">
              {project.keyFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                    style={{ background: project.accent }}
                  />
                  <span className="text-sm" style={{ color: "#BDBDBD" }}>{f}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Technologies */}
          <Section label="Technologies & Frameworks">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>
          </Section>

          {/* Approach */}
          <Section label="Development Approach">
            <div
              className="rounded-2xl p-4 text-sm leading-relaxed border border-white/[0.06]"
              style={{ background: "rgba(255,255,255,0.03)", color: "#8E8E8E" }}
            >
              {project.approach}
            </div>
          </Section>

          {/* Challenges + Outcome */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Section label="Challenges & Learnings">
              <p className="text-sm leading-relaxed" style={{ color: "#8E8E8E" }}>{project.challenges}</p>
            </Section>
            <Section label="Outcome">
              <p className="text-sm leading-relaxed" style={{ color: "#8E8E8E" }}>{project.outcome}</p>
            </Section>
          </div>

          {/* Screenshots placeholder */}
          <Section label="Screenshots">
            <div
              className="rounded-2xl border border-white/[0.06] h-32 flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <div className="text-center">
                <FlaskConical className="w-6 h-6 mx-auto mb-2 text-white/20" />
                <p className="text-xs text-white/25">Screenshots coming soon</p>
              </div>
            </div>
          </Section>

          {/* Footer buttons */}
          {(project.repoUrl || project.demoUrl) && (
            <div className="flex flex-wrap gap-3 pt-2 border-t border-white/[0.06]">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white/80 border border-white/10 hover:text-white hover:border-white/22 transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{
                    background: project.accentMuted,
                    color: project.accent,
                    border: `1px solid ${project.accent.replace("0.8", "0.2")}`,
                  }}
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
  );
}

/* ─────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────── */
export const Projects = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const [activeProject, setActiveProject] = useState<ProjectData | null>(null);

  /* Separate AI/Research vs Completed projects */
  const completedProjects = PROJECTS.filter((p) => !p.isResearch);
  const researchProjects = PROJECTS.filter((p) => p.isResearch);

  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">

        {/* ── Section Header ── */}
        <div
          className="mb-16 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(28px)",
          }}
        >
          <p className="section-label mb-3">Work</p>
          <h2 className="heading-lg text-white">Featured Projects</h2>
          <div className="section-divider mt-4" />
          <p className="mt-4 text-sm max-w-lg" style={{ color: "#8E8E8E" }}>
            AI-powered applications and research projects built with a focus on real-world impact,
            clean architecture, and modern technologies.
          </p>
        </div>

        {/* ── Completed Projects Grid ── */}
        <div
          className="mb-6 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transitionDelay: "100ms",
          }}
        >
          <div className="flex items-center gap-3 mb-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/30">
              Completed Projects
            </span>
            <div className="flex-1 h-px bg-white/[0.05]" />
            <span className="text-xs text-white/20">{completedProjects.length}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-5">
            {completedProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                inView={inView}
                onOpen={setActiveProject}
              />
            ))}
          </div>
        </div>

        {/* ── Research Projects Grid ── */}
        <div
          className="mt-14 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transitionDelay: "200ms",
          }}
        >
          <div className="flex items-center gap-3 mb-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/30">
              Research Projects
            </span>
            <div className="flex-1 h-px bg-white/[0.05]" />
            <span className="text-xs text-white/20">{researchProjects.length}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {researchProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={completedProjects.length + i}
                inView={inView}
                onOpen={setActiveProject}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Detail Modal ── */}
      {activeProject && (
        <DetailModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}

      {/* Modal keyframe injected inline — avoids touching global CSS */}
      <style>{`
        @keyframes modal-in {
          0%   { opacity: 0; transform: scale(0.96) translateY(12px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
};
