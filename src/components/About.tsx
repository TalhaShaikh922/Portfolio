import { useInView } from "react-intersection-observer";
import { Brain, Code, Palette, Rocket } from "lucide-react";

export const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const highlights = [
    {
      icon: Brain,
      title: "AI/ML Enthusiast",
      description: "Exploring deep learning and building intelligent systems from scratch.",
    },
    {
      icon: Code,
      title: "Full-Stack Developer",
      description: "End-to-end apps with React, Node.js, Python, and modern APIs.",
    },
    {
      icon: Palette,
      title: "UI/UX Designer",
      description: "Intuitive, beautiful interfaces with strong UX fundamentals.",
    },
    {
      icon: Rocket,
      title: "Problem Solver",
      description: "Turning complex challenges into clean, scalable solutions.",
    },
  ];

  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">

        {/* Section header */}
        <div
          className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="section-label mb-3">Background</p>
          <h2 className="heading-lg text-white">About Me</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Bio */}
        <div
          className={`max-w-3xl mb-16 transition-all duration-700 delay-150 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="card-premium p-8 space-y-4">
            <p className="text-base leading-relaxed" style={{ color: '#BDBDBD' }}>
              I'm a final-year Computer Engineering student specialising in AI &amp; Machine Learning at AIKTC, University of Mumbai.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#8E8E8E' }}>
              I enjoy building practical software applications and exploring how AI can solve real-world problems. My experience spans full-stack development, machine learning and backend integration, with hands-on work across academic and personal projects.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#8E8E8E' }}>
              I'm always looking to learn, collaborate and contribute to meaningful technology projects.
            </p>
          </div>
        </div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${200 + index * 80}ms` }}
            >
              <div className="card-premium p-6 h-full group">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: 'rgba(103,232,249,0.08)',
                    border: '1px solid rgba(103,232,249,0.15)',
                  }}
                >
                  <item.icon className="w-5 h-5" style={{ color: 'rgba(103,232,249,0.8)' }} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#8E8E8E' }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
