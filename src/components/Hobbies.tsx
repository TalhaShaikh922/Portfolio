import { useInView } from "react-intersection-observer";
import { Code2, Palette, BookOpen, Cpu, Rocket, Users } from "lucide-react";

const hobbies = [
  {
    icon: Code2,
    title: "Coding & Development",
    description: "Building interactive websites and experimenting with new technologies.",
    accent: "rgba(103,232,249,0.08)",
    accentBorder: "rgba(103,232,249,0.15)",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Designing interfaces and logos, including brand identity for NeuronYX Club.",
    accent: "rgba(196,181,253,0.08)",
    accentBorder: "rgba(196,181,253,0.15)",
  },
  {
    icon: BookOpen,
    title: "Islamic Studies",
    description: "Learning Al-Qur'ān meanings and exploring Islamic knowledge.",
    accent: "rgba(134,239,172,0.07)",
    accentBorder: "rgba(134,239,172,0.12)",
  },
  {
    icon: Cpu,
    title: "AI Experiments",
    description: "Exploring and prototyping ML/AI applications in my free time.",
    accent: "rgba(103,232,249,0.08)",
    accentBorder: "rgba(103,232,249,0.15)",
  },
  {
    icon: Rocket,
    title: "Startup Ideas",
    description: "Ideating and planning future tech ventures and product concepts.",
    accent: "rgba(196,181,253,0.08)",
    accentBorder: "rgba(196,181,253,0.15)",
  },
  {
    icon: Users,
    title: "Community Work",
    description: "Participating in tech workshops and supporting peers in learning.",
    accent: "rgba(134,239,172,0.07)",
    accentBorder: "rgba(134,239,172,0.12)",
  },
];

export const Hobbies = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="hobbies" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">

        {/* Header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="section-label mb-3">Beyond Code</p>
          <h2 className="heading-lg text-white">Interests & Hobbies</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Hobby cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl">
          {hobbies.map((hobby, index) => (
            <div
              key={index}
              className={`transition-all duration-600 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div
                className="group rounded-2xl p-6 h-full transition-all duration-300"
                style={{
                  background: '#0F0F0F',
                  border: '1px solid rgba(255,255,255,0.07)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                  transition: 'border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = 'rgba(255,255,255,0.12)';
                  el.style.transform = 'translateY(-3px)';
                  el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.4)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = 'rgba(255,255,255,0.07)';
                  el.style.transform = 'translateY(0)';
                  el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: hobby.accent, border: `1px solid ${hobby.accentBorder}` }}
                >
                  <hobby.icon className="w-4 h-4 text-white/80" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">{hobby.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#8E8E8E' }}>{hobby.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* "What I love" compact list */}
        <div
          className={`mt-12 max-w-2xl transition-all duration-700 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#8E8E8E' }}>What I love to do</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              "Building interactive websites that blend creativity & function",
              "Experimenting with AI to solve real-world problems",
              "Turning product ideas into working prototypes",
              "Planning future AI & software startups",
              "Reading research papers & staying current on tech",
              "Creating brand identities and visual design systems",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div
                  className="w-1 h-1 rounded-full shrink-0 mt-2"
                  style={{ background: 'rgba(103,232,249,0.5)' }}
                />
                <p className="text-xs leading-relaxed" style={{ color: '#8E8E8E' }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
