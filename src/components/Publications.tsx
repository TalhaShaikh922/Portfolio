import { useInView } from "react-intersection-observer";

export const Publications = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const publications = [
    {
      title: "Pneumonia and Covid-19 Detection From Chest X-rays Using Deep Learning",
      type: "Research Review",
      description:
        "A comprehensive review of AI applications for disease classification using CNNs and deep learning architectures for automated detection of respiratory diseases from medical imaging.",
      journal: "Research Publication",
      year: "2024",
      topics: ["Deep Learning", "Medical AI", "Computer Vision", "Healthcare"],
      impact: "Contributing to automated healthcare diagnostics",
    },
  ];

  const certifications = [
    {
      title: "Computer Architecture",
      issuer: "NPTEL — National Programme on Technology Enhanced Learning",
      description:
        "Comprehensive certification covering processor design, memory hierarchy, and system performance optimisation.",
      year: "2024",
      skills: ["System Design", "Processor Architecture", "Performance Optimisation"],
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5a/NPTEL_logo.png/220px-NPTEL_logo.png",
    },
  ];

  return (
    <section id="publications" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">

        {/* Header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="section-label mb-3">Research</p>
          <h2 className="heading-lg text-white">Publications & Certifications</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Research Publications */}
        <div className={`mb-12 transition-all duration-700 delay-150 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-semibold mb-5 uppercase tracking-widest" style={{ color: '#8E8E8E' }}>Research Papers</p>
          <div className="max-w-4xl space-y-4">
            {publications.map((pub, index) => (
              <div
                key={index}
                className="card-premium p-7 group"
              >
                <div className="flex items-start gap-5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: 'rgba(196,181,253,0.08)', border: '1px solid rgba(196,181,253,0.15)' }}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="rgba(196,181,253,0.8)" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-3 flex-wrap mb-2">
                      <h4 className="text-base font-semibold text-white leading-snug">{pub.title}</h4>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="text-[11px] px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(196,181,253,0.08)', color: 'rgba(196,181,253,0.8)', border: '1px solid rgba(196,181,253,0.15)' }}
                      >
                        {pub.type}
                      </span>
                      <span className="text-xs" style={{ color: '#8E8E8E' }}>{pub.journal} · {pub.year}</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: '#8E8E8E' }}>{pub.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {pub.topics.map((topic, i) => (
                        <span
                          key={i}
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
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className={`transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-semibold mb-5 uppercase tracking-widest" style={{ color: '#8E8E8E' }}>Certifications</p>
          <div className="max-w-4xl space-y-4">
            {certifications.map((cert, index) => (
              <div key={index} className="card-premium p-7 group">
                <div className="flex items-start gap-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 p-2"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <img src={cert.logo} alt={cert.issuer} className="w-full h-full object-contain" loading="lazy" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-white mb-1">{cert.title}</h4>
                    <p className="text-xs mb-3" style={{ color: 'rgba(103,232,249,0.7)' }}>{cert.issuer} · {cert.year}</p>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: '#8E8E8E' }}>{cert.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2.5 py-1 rounded-full border"
                          style={{ background: 'rgba(255,255,255,0.03)', color: '#8E8E8E', borderColor: 'rgba(255,255,255,0.08)' }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
