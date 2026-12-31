import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { BookOpen, FileText, Award, ChevronDown, ChevronUp } from "lucide-react";

export const Publications = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [researchExpanded, setResearchExpanded] = useState(false);

  const researchProject = {
    title: "GIS-Based Green Space Optimization",
    classification: "Research Project",
    description:
      "A research project exploring the use of Geographic Information Systems (GIS), geospatial analytics and machine learning approaches for urban green-space planning and Urban Heat Island mitigation.",
    focus: [
      "Urban environmental analysis and green-space planning",
      "Geospatial mapping and spatial analysis",
      "Exploration of remote sensing and machine learning approaches",
      "Research framework for sustainable urban development",
    ],
    areas: ["GIS", "Geospatial Analytics", "Remote Sensing", "Machine Learning"],
  };

  const publication = {
    title: "Pneumonia and COVID-19 Detection from Chest X-rays Using Deep Learning",
    type: "Review Paper",
    date: "April 2025",
    description:
      "A review paper examining the application of deep learning techniques for identifying pneumonia and COVID-19 from chest X-ray images.",
    topics: ["Deep Learning", "Medical Imaging", "Computer Vision"],
  };

  const certifications = [
    {
      number: "01",
      title: "Cyber Security and Privacy",
      issuer: "NPTEL — IIT Madras",
      details: "July–October 2026 · 12 weeks · Elite — 73%",
    },
    {
      number: "02",
      title: "Computer Architecture",
      issuer: "NPTEL — IIT Madras",
      details: "July–October 2024 · 12 weeks · Score: 52%",
    },
    {
      number: "03",
      title: "CSS and JavaScript Complete Course for Beginners",
      issuer: "Udemy · Instructor: Proper Dot Institute",
      details: "Completed 20 October 2024 · 4 hours",
    },
    {
      number: "04",
      title: "Samsung Innovation Campus — AI/ML Program",
      issuer: "Samsung Innovation Campus",
      details: "Completed ",
    },
    {
      number: "05",
      title: "Machine Learning for Data Science Projects",
      issuer: "IBM SkillsBuild",
      details: "Completed · ",
    },
  ];

  return (
    <section id="publications" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">

        {/* Header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="section-label mb-3">Academic &amp; Credentials</p>
          <h2 className="heading-lg text-white">Research, Publications &amp; Certifications</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Research Project (compact with View Details) */}
        <div id="research" className={`mb-12 scroll-mt-24 transition-all duration-700 delay-150 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-semibold mb-5 uppercase tracking-widest" style={{ color: '#8E8E8E' }}>Research Project</p>
          <div className="max-w-4xl">
            <div className="card-premium p-6 md:p-7">
              <div className="flex items-start gap-4 md:gap-5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: 'rgba(103,232,249,0.08)', border: '1px solid rgba(103,232,249,0.15)' }}
                >
                  <BookOpen className="w-4 h-4" style={{ color: 'rgba(103,232,249,0.85)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h4 className="text-base font-semibold text-white">{researchProject.title}</h4>
                    <span
                      className="text-[11px] px-2.5 py-0.5 rounded-full"
                      style={{ background: 'rgba(103,232,249,0.08)', color: 'rgba(103,232,249,0.85)', border: '1px solid rgba(103,232,249,0.15)' }}
                    >
                      {researchProject.classification}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed mb-3 ${researchExpanded ? "" : "line-clamp-2"}`} style={{ color: '#BDBDBD' }}>
                    {researchProject.description}
                  </p>

                  {researchExpanded && (
                    <ul className="space-y-1.5 mb-4">
                      {researchProject.focus.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs" style={{ color: '#8E8E8E' }}>
                          <span className="w-1 h-1 rounded-full shrink-0 mt-1.5" style={{ background: 'rgba(103,232,249,0.6)' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {researchProject.areas.map((area) => (
                        <span
                          key={area}
                          className="text-[11px] px-2.5 py-1 rounded-full border"
                          style={{ background: 'rgba(255,255,255,0.03)', color: '#8E8E8E', borderColor: 'rgba(255,255,255,0.08)' }}
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setResearchExpanded((v) => !v)}
                      className="min-h-[36px] inline-flex items-center gap-1 text-xs font-medium text-cyan-300/85 hover:text-cyan-200 transition-colors"
                    >
                      {researchExpanded ? (
                        <>Hide Details <ChevronUp className="w-3.5 h-3.5" /></>
                      ) : (
                        <>View Details <ChevronDown className="w-3.5 h-3.5" /></>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Research Publication */}
        <div className={`mb-12 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-semibold mb-5 uppercase tracking-widest" style={{ color: '#8E8E8E' }}>Research Publication</p>
          <div className="max-w-4xl">
            <div className="card-premium p-7">
              <div className="flex items-start gap-5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: 'rgba(196,181,253,0.08)', border: '1px solid rgba(196,181,253,0.15)' }}
                >
                  <FileText className="w-4 h-4" style={{ color: 'rgba(196,181,253,0.85)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-semibold text-white leading-snug mb-2">{publication.title}</h4>
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-[11px] px-2.5 py-0.5 rounded-full"
                      style={{ background: 'rgba(196,181,253,0.08)', color: 'rgba(196,181,253,0.85)', border: '1px solid rgba(196,181,253,0.15)' }}
                    >
                      {publication.type}
                    </span>
                    <span className="text-xs" style={{ color: '#8E8E8E' }}>{publication.date}</span>
                  </div>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: '#BDBDBD' }}>{publication.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {publication.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-[11px] px-2.5 py-1 rounded-full border"
                        style={{ background: 'rgba(255,255,255,0.03)', color: '#8E8E8E', borderColor: 'rgba(255,255,255,0.08)' }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className={`transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-semibold mb-5 uppercase tracking-widest" style={{ color: '#8E8E8E' }}>Certifications</p>
          <div className="max-w-4xl space-y-3">
            {certifications.map((cert) => (
              <div
                key={cert.number}
                className="card-premium px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(103,232,249,0.06)', border: '1px solid rgba(103,232,249,0.15)' }}
                  >
                    <Award className="w-4 h-4" style={{ color: 'rgba(103,232,249,0.85)' }} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-start sm:items-center gap-2 mb-0.5">
                      <span className="text-[11px] font-mono text-cyan-300/75 shrink-0 mt-0.5 sm:mt-0">{cert.number}</span>
                      <h4 className="text-sm md:text-base font-semibold text-white break-words">{cert.title}</h4>
                    </div>
                    <p className="text-xs" style={{ color: 'rgba(103,232,249,0.8)' }}>{cert.issuer}</p>
                  </div>
                </div>
                <span
                  className="text-xs px-3 py-1.5 rounded-full border shrink-0 self-start sm:self-center"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    color: '#BDBDBD',
                  }}
                >
                  {cert.details}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
