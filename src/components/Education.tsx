import { useInView } from "react-intersection-observer";
import { GraduationCap, TrendingUp } from "lucide-react";

export const Education = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const timeline = [
    {
      year: "2023 – 2027",
      degree: "B.E. Computer Science & Engineering",
      specialization: "Artificial Intelligence & Machine Learning",
      institution: "Anjuman-I-Islam's Kalsekar Technical Campus",
      university: "Mumbai University, India",
      status: "Final Year",
      highlights: [
        "Specialising in AI/ML with focus on deep learning applications",
        "Active in technical clubs and research communities",
        "Led multiple project teams and technical workshops",
      ],
    },
  ];

  const academicStrengths = [
    { subject: "Python Programming", level: 90 },
    { subject: "Data Structures & Algorithms", level: 85 },
    { subject: "Database Management Systems", level: 88 },
    { subject: "Operating Systems", level: 82 },
    { subject: "Computer Networks", level: 80 },
    { subject: "Machine Learning", level: 85 },
  ];

  return (
    <section id="education" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">

        {/* Header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="section-label mb-3">Academic</p>
          <h2 className="heading-lg text-white">Education</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Timeline */}
        <div className={`max-w-4xl mb-12 transition-all duration-700 delay-150 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {timeline.map((edu, index) => (
            <div key={index} className="relative pl-10">
              {/* Timeline line */}
              <div
                className="absolute left-0 top-4 bottom-0 w-px"
                style={{ background: 'rgba(255,255,255,0.07)' }}
              />
              {/* Dot */}
              <div
                className="absolute left-[-5px] top-4 w-3 h-3 rounded-full"
                style={{
                  background: 'rgba(103,232,249,0.7)',
                  boxShadow: '0 0 12px rgba(103,232,249,0.3)',
                }}
              />

              <div className="card-premium p-8">
                <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
                  <div>
                    <span
                      className="text-[11px] px-2.5 py-1 rounded-full mb-3 inline-block"
                      style={{ background: 'rgba(103,232,249,0.07)', color: 'rgba(103,232,249,0.8)', border: '1px solid rgba(103,232,249,0.15)' }}
                    >
                      {edu.year}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                    <p className="text-sm font-medium mb-1" style={{ color: 'rgba(103,232,249,0.7)' }}>{edu.specialization}</p>
                    <p className="text-sm" style={{ color: '#BDBDBD' }}>{edu.institution}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#8E8E8E' }}>{edu.university}</p>
                  </div>
                  <span
                    className="px-3 py-1 text-xs font-semibold rounded-full self-start"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#BDBDBD',
                    }}
                  >
                    {edu.status}
                  </span>
                </div>

                <div className="space-y-2">
                  {edu.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div
                        className="w-1 h-1 rounded-full shrink-0 mt-2"
                        style={{ background: 'rgba(103,232,249,0.5)' }}
                      />
                      <span className="text-sm" style={{ color: '#8E8E8E' }}>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Academic strengths */}
        <div className={`max-w-4xl transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="card-premium p-8">
            <div className="flex items-center gap-2 mb-7">
              <TrendingUp className="w-4 h-4" style={{ color: 'rgba(103,232,249,0.7)' }} />
              <h3 className="text-sm font-semibold text-white">Academic Strengths</h3>
            </div>

            <div className="space-y-5">
              {academicStrengths.map((s, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm" style={{ color: '#BDBDBD' }}>{s.subject}</span>
                    <span className="text-xs font-medium" style={{ color: 'rgba(103,232,249,0.7)' }}>{s.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: inView ? `${s.level}%` : "0%",
                        background: 'linear-gradient(90deg, rgba(103,232,249,0.7), rgba(103,232,249,0.3))',
                        transition: `width 1s cubic-bezier(0.16, 1, 0.3, 1) ${index * 80}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
