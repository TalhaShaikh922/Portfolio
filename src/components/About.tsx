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
              I'm <span className="text-white font-medium">Talha Shaikh</span>, a Computer Science student at Mumbai University specialising in{" "}
              <span className="text-white font-medium">Artificial Intelligence & Machine Learning</span>. Currently in my 3rd year, I build AI-powered products that solve real problems — from healthcare diagnostics to academic analytics.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#8E8E8E' }}>
              Beyond engineering, I'm passionate about Islamic studies, creative design, and community leadership. I founded the{" "}
              <span style={{ color: 'rgba(196,181,253,0.8)' }} className="font-medium">NeuronYX Club</span> and aim to build startups that make a meaningful difference.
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
