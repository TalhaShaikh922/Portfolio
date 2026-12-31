import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { Briefcase, Users, Award, ExternalLink } from "lucide-react";

export const Experience = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="experience" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">

        {/* Header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="section-label mb-3">Career &amp; Leadership</p>
          <h2 className="heading-lg text-white">Experience &amp; Leadership</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Professional Experience */}
        <div className={`max-w-4xl mb-12 transition-all duration-700 delay-150 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-2 mb-6">
            <Briefcase className="w-4 h-4" style={{ color: 'rgba(103,232,249,0.7)' }} />
            <h3 className="text-lg font-semibold text-white">Professional Experience</h3>
          </div>

          <div className="relative md:pl-10">
            <div
              className="hidden md:block absolute left-0 top-4 bottom-0 w-px"
              style={{ background: 'rgba(255,255,255,0.07)' }}
            />
            <div
              className="hidden md:block absolute left-[-5px] top-4 w-3 h-3 rounded-full"
              style={{
                background: 'rgba(103,232,249,0.7)',
                boxShadow: '0 0 12px rgba(103,232,249,0.3)',
              }}
            />

            <div className="card-premium p-6 md:p-8">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-1.5"
                    style={{
                      background: 'rgba(255,255,255,0.95)',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    {!logoError ? (
                      <img
                        src="/assets/logo/YY_cropped.png"
                        alt="Yuga Yatra Retail (OPC) Private Limited logo"
                        className="w-full h-full object-contain"
                        onError={() => setLogoError(true)}
                      />
                    ) : (
                      <span className="text-xs font-bold text-neutral-900">YY</span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span
                        className="text-[11px] px-2.5 py-1 rounded-full inline-block"
                        style={{ background: 'rgba(103,232,249,0.07)', color: 'rgba(103,232,249,0.8)', border: '1px solid rgba(103,232,249,0.15)' }}
                      >
                        21 December 2026 – 21 February 2027
                      </span>
                      <span
                        className="text-[11px] px-2.5 py-1 rounded-full inline-block"
                        style={{ background: 'rgba(134,239,172,0.08)', color: 'rgba(134,239,172,0.9)', border: '1px solid rgba(134,239,172,0.2)' }}
                      >
                        Ongoing
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-0.5">Software Engineer Intern</h4>
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        href="https://www.yugayatraretail.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium inline-flex items-center gap-1 hover:underline"
                        style={{ color: 'rgba(103,232,249,0.8)' }}
                      >
                        Yuga Yatra Retail (OPC) Private Limited
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-xs mt-0.5" style={{ color: '#8E8E8E' }}>
                      Bengaluru, Karnataka, India
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: '#BDBDBD' }}>
                Working on software development and practical technology projects, with exposure to AI-assisted development tools, website and application development, and collaborative project workflows.
              </p>
            </div>
          </div>
        </div>

        {/* Leadership Experience */}
        <div id="leadership" className={`max-w-4xl mb-12 scroll-mt-24 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-4 h-4" style={{ color: 'rgba(103,232,249,0.7)' }} />
            <h3 className="text-lg font-semibold text-white">Leadership Experience</h3>
          </div>

          <div className="relative pl-10">
            <div
              className="absolute left-0 top-4 bottom-0 w-px"
              style={{ background: 'rgba(255,255,255,0.07)' }}
            />
            <div
              className="absolute left-[-5px] top-4 w-3 h-3 rounded-full"
              style={{
                background: 'rgba(103,232,249,0.7)',
                boxShadow: '0 0 12px rgba(103,232,249,0.3)',
              }}
            />

            <div className="card-premium p-8 space-y-4">
              <div>
                <span
                  className="text-[11px] px-2.5 py-1 rounded-full mb-2 inline-block"
                  style={{ background: 'rgba(103,232,249,0.07)', color: 'rgba(103,232,249,0.8)', border: '1px solid rgba(103,232,249,0.15)' }}
                >
                  June 2025 – November 2026
                </span>
                <h4 className="text-xl font-bold text-white mb-0.5">Design Team Lead</h4>
                <p className="text-sm font-medium" style={{ color: 'rgba(103,232,249,0.7)' }}>
                  NeurOnyx Club — AIKTC ACM Student Chapter
                </p>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: '#BDBDBD' }}>
                Led the design team and coordinated visual communication for technical events, workshops and student initiatives. Contributed to event branding, creative assets and maintaining visual consistency.
              </p>

              <div className="flex items-start gap-2.5 pt-1">
                <div
                  className="w-1 h-1 rounded-full shrink-0 mt-2"
                  style={{ background: 'rgba(103,232,249,0.5)' }}
                />
                <span className="text-sm" style={{ color: '#8E8E8E' }}>
                  HACKTOON 1.0: Led design and branding efforts for an AI/ML hackathon organised for first-year students.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Institutional Participation */}
        <div className={`max-w-4xl transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-4 h-4" style={{ color: 'rgba(103,232,249,0.7)' }} />
            <h3 className="text-lg font-semibold text-white">Hackathon Participation</h3>
          </div>

          <div className="relative md:pl-10">
            <div
              className="hidden md:block absolute left-0 top-4 bottom-0 w-px"
              style={{ background: 'rgba(255,255,255,0.07)' }}
            />
            <div
              className="hidden md:block absolute left-[-5px] top-4 w-3 h-3 rounded-full"
              style={{
                background: 'rgba(103,232,249,0.7)',
                boxShadow: '0 0 12px rgba(103,232,249,0.3)',
              }}
            />

            <div className="card-premium p-6 md:p-8">
              <span
                className="text-[11px] px-2.5 py-1 rounded-full mb-2 inline-block"
                style={{ background: 'rgba(103,232,249,0.07)', color: 'rgba(103,232,249,0.8)', border: '1px solid rgba(103,232,249,0.15)' }}
              >
                September 2025
              </span>
              <h4 className="text-xl font-bold text-white mb-0.5">Smart India Hackathon (SIH)</h4>
              <p className="text-sm font-medium mb-2" style={{ color: 'rgba(103,232,249,0.7)' }}>
                Institutional / Internal Hackathon — AIKTC
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#8E8E8E' }}>
                Participated in the institutional internal round of the Smart India Hackathon.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
